export enum RegistryAddressEnum {
  DOCKER = 'https://registry.cn-hangzhou.aliyuncs.com',
  NPM = 'https://registry.npmjs.org',
  VIP_DOCKER = 'registry.cn-hangzhou.aliyuncs.com',
  NPM_ALIBABA = 'https://registry.npmmirror.com',
  /** npmmirror 同步任务的提交地址，查询仍走 NPM_ALIBABA。 */
  NPM_ALIBABA_DIRECT = 'https://registry-direct.npmmirror.com',
  NPM_TENCENT = 'https://mirrors.tencent.com/npm/',
}
