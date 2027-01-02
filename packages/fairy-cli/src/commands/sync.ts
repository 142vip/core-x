import type { VipCommanderOptions, VipPackageCliCommander } from '@142vip/utils'
import { setTimeout as delay } from 'node:timers/promises'
import { createDebouncedRequest, createVipAxios, HttpStatus, isAxiosError, isCancel } from '@142vip/axios'
import {
  RegistryAddressEnum,
  TimeDurationMs,
  VipColor,
  VipConsole,
  VipInquirer,
  vipLogger,
  VipMonorepo,
  VipNodeJS,
  VipNpm,
} from '@142vip/utils'
import { name as fairyCliPackageName } from '../../package.json'
import { CommandEnum } from '../constant'
import { registerFairySubcommand, runOrDryRun } from '../utils'

interface RequestSync {
  ok: boolean
  id: string
}

interface SyncState {
  ok: boolean
  logUrl?: string
}

interface NpmSearchResult {
  objects: {
    package: { name: string, description?: string }
  }[]
}

// 交互停留时间不定，使用 Node HTTP/1.1 适配器，避免保留空闲的 HTTP/2 会话。
const registry = createVipAxios({
  adapter: 'http',
  httpVersion: 1,
  timeout: 10 * TimeDurationMs.ONE_SECOND,
})

/** 发起 cnpm 同步 */
async function requestSync(packageName: string, dryRun?: boolean): Promise<void> {
  const path = `/-/package/${packageName}/syncs`
  const syncUrl = `${RegistryAddressEnum.NPM_ALIBABA_DIRECT}${path}`
  const stateUrl = `${RegistryAddressEnum.NPM_ALIBABA}${path}`

  await runOrDryRun(dryRun, 'sync', [
    `PUT ${syncUrl}`,
    `GET ${stateUrl}/{id}（约 2s 后查询）`,
    `GET {logUrl}（拉取同步日志）`,
  ], async () => {
    vipLogger.logByBlank(`【${fairyCliPackageName}】开始同步 ${VipColor.green(packageName)}`)
    const { data: task } = await registry.put<RequestSync>(syncUrl)
    if (!task.ok || !task.id)
      throw new Error('镜像站未返回同步任务编号')

    // 等待镜像站生成日志，查询失败也应由当前命令处理。
    await delay(2 * TimeDurationMs.ONE_SECOND)
    const { data: state } = await registry.get<SyncState>(`${stateUrl}/${task.id}`)
    if (!state.ok)
      throw new Error(`无法查询同步任务 ${task.id}`)
    if (!state.logUrl) {
      VipConsole.log(`已提交同步任务 ${task.id}，暂未生成日志`)
      return
    }
    const { data: log } = await registry.get<string>(state.logUrl, { responseType: 'text' })
    VipConsole.log(log)
  })
}

/** 限流只影响本次选包。继续编辑时直接更新本地候选，不再向 npm 重试。 */
function createPackageSearch() {
  const search = createDebouncedRequest(async (keyword: string, signal) => {
    const { data } = await registry.get<NpmSearchResult>(`${RegistryAddressEnum.NPM}/-/v1/search`, {
      params: { text: keyword, size: 20 },
      signal,
      timeout: 5 * TimeDurationMs.ONE_SECOND,
    })
    return data.objects.map(({ package: pkg }) => ({
      name: pkg.name,
      value: pkg.name,
      description: pkg.description,
    }))
  }, 400)

  let offlineReason = ''
  return async (input: string | undefined, { signal }: { signal: AbortSignal }) => {
    const keyword = input?.trim()
    if (!keyword || signal.aborted)
      return []

    if (!offlineReason && keyword.length >= 2 && (!keyword.startsWith('@') || /\/.+/.test(keyword))) {
      try {
        const choices = await search(keyword, signal)
        if (signal.aborted)
          return []
        if (choices.length)
          return choices
      }
      catch (error) {
        if (signal.aborted || isCancel(error))
          return []
        offlineReason = isAxiosError(error) && error.response?.status === HttpStatus.TOO_MANY_REQUESTS
          ? 'npm 搜索已限流（HTTP 429）'
          : 'npm 搜索暂不可用'
      }
    }

    if (!VipNpm.isBarePackageName(keyword))
      return []
    const description = offlineReason ? `${offlineReason}，请确认完整包名后回车` : '按输入的完整包名同步'
    return [{ name: keyword, value: keyword, description }]
  }
}

/**
 * `fa sync`：将指定 npm 包同步到 CNPM 镜像（npmmirror sync API）。
 * - `--vip`：从 Monorepo `packages/*` 交互选包
 * - `--dry-run`：只打印 HTTP 步骤
 */
export async function syncMain(program: VipPackageCliCommander): Promise<void> {
  registerFairySubcommand<[string | undefined, VipCommanderOptions]>(program, CommandEnum.SYNC, async (packageName, options) => {
    if (packageName == null && options.vip) {
      const packageNames = VipMonorepo.getPkgNames('./packages/*')
      packageName = await VipInquirer.promptSearch('请选择需要同步的模块包名称：', VipInquirer.handleSimpleSearchSource(packageNames))
    }
    else if (packageName == null) {
      packageName = await VipInquirer.promptSearch('请输入需要同步的模块包名称：', createPackageSearch())
    }

    if (packageName == null)
      return
    try {
      if (!VipNpm.isBarePackageName(packageName))
        throw new Error('请提供完整包名，例如 @142vip/utils')
      await requestSync(packageName, options.dryRun)
    }
    catch (error) {
      // 不输出响应体或日志签名地址。
      const status = isAxiosError(error) && error.response?.status
      const reason = status ? `HTTP ${status}` : error instanceof Error ? error.message : '请求异常'
      VipConsole.error(`同步失败：${reason}`)
      VipNodeJS.existErrorProcess()
    }
  }, (command) => {
    command.argument('[packageName]', '需要同步的模块包名称')
  })
}
