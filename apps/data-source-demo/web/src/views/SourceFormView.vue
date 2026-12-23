<script setup lang="ts">
import type { ConnectionTestResult, DataSourceField, DataSourceTypeMeta } from 'data-source-demo'
import { Message } from '@142vip/vue/element-plus'
import { onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { api } from '../api'
import PageHeader from '../components/PageHeader.vue'
import TestResultCard from '../components/TestResultCard.vue'

const router = useRouter()
const types = ref<DataSourceTypeMeta[]>([])
const loading = ref(true)
const loadError = ref('')
const currentType = ref('')
const name = ref('')
const values = reactive<Record<string, string>>({})
const testResult = ref<ConnectionTestResult | null>(null)
const formError = ref('')
const testing = ref(false)
const saving = ref(false)

function currentMeta(): DataSourceTypeMeta | undefined {
  return types.value.find(item => item.type === currentType.value)
}

function applyDefaults(meta: DataSourceTypeMeta, preserve?: Record<string, string>): void {
  for (const key of Object.keys(values))
    delete values[key]
  for (const field of meta.fields) {
    const previous = preserve?.[field.key]
    if ((field.key === 'host' || field.key === 'username' || field.key === 'password') && previous != null && previous !== '')
      values[field.key] = previous
    else
      values[field.key] = field.defaultValue == null ? '' : String(field.defaultValue)
  }
}

function collectValues(): Record<string, unknown> {
  const meta = currentMeta()
  const result: Record<string, unknown> = { name: name.value.trim(), type: currentType.value }
  if (meta == null)
    return result
  for (const field of meta.fields) {
    const value = values[field.key] ?? ''
    result[field.key] = field.type === 'number' && value !== '' ? Number(value) : value
  }
  return result
}

function handleTypeChange(): void {
  const meta = currentMeta()
  if (meta == null)
    return
  const previous = { ...values }
  applyDefaults(meta, previous)
  testResult.value = null
  formError.value = ''
}

async function runTest(): Promise<void> {
  formError.value = ''
  testResult.value = null
  testing.value = true
  try {
    testResult.value = await api.testDraft({ config: collectValues() })
  }
  catch (error) {
    formError.value = error instanceof Error ? error.message : '连接测试失败'
  }
  finally {
    testing.value = false
  }
}

async function handleSubmit(): Promise<void> {
  formError.value = ''
  if (name.value.trim() === '') {
    formError.value = '数据源名称不能为空'
    return
  }
  saving.value = true
  try {
    await api.createSource(collectValues())
    Message.success('数据源保存成功')
    await router.push('/list')
  }
  catch (error) {
    formError.value = error instanceof Error ? error.message : '保存失败'
  }
  finally {
    saving.value = false
  }
}

function fieldPlaceholder(field: DataSourceField): string {
  return field.placeholder ?? ''
}

onMounted(async () => {
  try {
    types.value = await api.getSourceTypes()
    const first = types.value[0]
    if (first != null) {
      currentType.value = first.type
      applyDefaults(first)
    }
  }
  catch (error) {
    loadError.value = error instanceof Error ? error.message : '数据源类型加载失败'
  }
  finally {
    loading.value = false
  }
})
</script>

<template>
  <div>
    <PageHeader title="新建数据源" subtitle="填写连接参数，系统自动校验连通性" />
    <div v-if="loading" class="page-loading">
      加载中...
    </div>
    <div v-else-if="loadError !== ''" class="error-state">
      {{ loadError }}
    </div>
    <form v-else class="panel form-card source-form" @submit.prevent="handleSubmit">
      <el-form label-width="108px" @submit.prevent>
        <el-form-item label="数据源名称">
          <el-input v-model="name" placeholder="例如：业务主库 MySQL" autocomplete="off" />
        </el-form-item>
        <el-form-item label="数据源类型">
          <el-select v-model="currentType" style="width: 100%" @change="handleTypeChange">
            <el-option v-for="item in types" :key="item.type" :label="item.label" :value="item.type" />
          </el-select>
        </el-form-item>
        <template v-if="currentMeta() != null">
          <el-form-item v-for="field in currentMeta()!.fields" :key="field.key" :label="field.label">
            <el-select v-if="field.type === 'select'" v-model="values[field.key]" style="width: 100%">
              <el-option
                v-for="option in field.options ?? []"
                :key="option.value"
                :label="option.label"
                :value="option.value"
              />
            </el-select>
            <el-input
              v-else-if="field.type === 'textarea'"
              v-model="values[field.key]"
              type="textarea"
              :rows="2"
              :placeholder="fieldPlaceholder(field)"
              spellcheck="false"
            />
            <el-input
              v-else
              v-model="values[field.key]"
              :type="field.type === 'password' ? 'password' : field.type === 'number' ? 'number' : 'text'"
              :placeholder="fieldPlaceholder(field)"
              :show-password="field.type === 'password'"
              :autocomplete="field.type === 'password' ? 'new-password' : 'off'"
            />
          </el-form-item>
        </template>
      </el-form>

      <div v-if="testResult != null" class="draft-result">
        <TestResultCard :result="testResult" />
      </div>

      <div class="form-actions">
        <el-button type="primary" :loading="testing" :disabled="saving" @click="runTest">
          测试连接
        </el-button>
        <el-button plain type="primary" :loading="saving" :disabled="testing" native-type="submit">
          保存
        </el-button>
      </div>
      <div class="form-error">
        {{ formError }}
      </div>
    </form>
  </div>
</template>
