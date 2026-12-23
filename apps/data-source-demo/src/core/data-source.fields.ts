import type { DataSourceField, DataSourceTypeMeta } from './data-source.interface.js'
import { DataSourceType, DataSourceTypeLabel, DataSourceTypeOrder } from './data-source.enums.js'

const JSON_FIELDS = ['headers', 'params', 'body', 'headerParams', 'bodyParams', 'queryParams']

function sqlFields(port: number, databasePlaceholder = 'trade'): DataSourceField[] {
  return [
    { key: 'host', label: '主机地址', type: 'text', required: true, defaultValue: '127.0.0.1', placeholder: '127.0.0.1' },
    { key: 'port', label: '端口', type: 'number', required: true, defaultValue: port },
    { key: 'username', label: '用户名', type: 'text', required: true, placeholder: 'root' },
    { key: 'password', label: '密码', type: 'password', required: true, placeholder: '请输入密码' },
    { key: 'database', label: '默认数据库', type: 'text', required: true, placeholder: databasePlaceholder },
  ]
}

function getFields(type: DataSourceType): DataSourceField[] {
  switch (type) {
    case DataSourceType.MySQL:
      return sqlFields(3306)
    case DataSourceType.PostgreSQL:
      return sqlFields(5432, 'ds_demo')
    case DataSourceType.Oracle:
      return sqlFields(1521, 'ORCL')
    case DataSourceType.SQLServer:
      return sqlFields(1433, 'master')
    case DataSourceType.MongoDB:
      return [
        { key: 'host', label: '主机地址', type: 'text', required: true, defaultValue: '127.0.0.1', placeholder: '127.0.0.1' },
        { key: 'port', label: '端口', type: 'number', required: true, defaultValue: 27017 },
        { key: 'username', label: '用户名', type: 'text', required: true, placeholder: 'app_reader' },
        { key: 'password', label: '密码', type: 'password', required: true, placeholder: '请输入密码' },
        { key: 'collection', label: '集合名', type: 'text', required: true, placeholder: 'customers' },
      ]
    case DataSourceType.ClickHouse:
      return sqlFields(8123)
    case DataSourceType.DaMeng:
      return sqlFields(5236, 'DAMENG')
    case DataSourceType.Kingbase:
      return sqlFields(54321, 'kingbase')
    case DataSourceType.IBMDB2:
      return sqlFields(50000, 'SAMPLE')
    case DataSourceType.HttpApi:
      return [
        { key: 'url', label: '请求地址', type: 'text', required: true, placeholder: 'http://127.0.0.1:8080/api/orders' },
        {
          key: 'method',
          label: '请求方法',
          type: 'select',
          required: true,
          defaultValue: 'GET',
          options: ['GET', 'POST', 'PUT', 'DELETE'].map(method => ({ label: method, value: method })),
        },
        { key: 'headers', label: '请求头', type: 'textarea', placeholder: '{"Authorization": "Bearer xxx"}' },
        { key: 'params', label: '查询参数', type: 'textarea', placeholder: '{"page": 1}' },
        { key: 'body', label: '请求体', type: 'textarea', placeholder: '{"id": 1}' },
      ]
    case DataSourceType.AliGateway:
      return [
        { key: 'appKey', label: 'App Key', type: 'text', required: true, placeholder: '应用的 AppKey' },
        { key: 'appSecret', label: 'App Secret', type: 'password', required: true, placeholder: '请输入 AppSecret' },
        { key: 'url', label: '请求地址', type: 'text', required: true, placeholder: 'https://gateway.example.com/api' },
        {
          key: 'method',
          label: '请求方法',
          type: 'select',
          required: true,
          defaultValue: 'post',
          options: ['post', 'get', 'put', 'delete'].map(method => ({ label: method.toUpperCase(), value: method })),
        },
        { key: 'headerParams', label: '请求头', type: 'textarea', placeholder: '{}' },
        { key: 'bodyParams', label: '请求体', type: 'textarea', placeholder: '{}' },
      ]
    case DataSourceType.DTable:
      return [
        { key: 'apiKey', label: 'API Key', type: 'password', required: true, placeholder: '请输入 API Key' },
        { key: 'tableId', label: '表 ID', type: 'text', required: true, placeholder: 'tbl_xxx' },
        { key: 'viewId', label: '视图 ID', type: 'text', required: true, placeholder: 'view_xxx' },
        { key: 'maxRecords', label: '最大记录数', type: 'number', defaultValue: 1000 },
      ]
    case DataSourceType.RealtimeApi:
      return [
        { key: 'apiId', label: 'API ID', type: 'number', required: true, placeholder: '10001' },
        { key: 'appKey', label: 'App Key', type: 'text', required: true, placeholder: '20001' },
        { key: 'appSecret', label: 'App Secret', type: 'password', required: true, placeholder: '请输入 AppSecret' },
        { key: 'url', label: '请求地址', type: 'text', required: true, placeholder: 'http://127.0.0.1:9090/api/v1' },
        {
          key: 'method',
          label: '请求方法',
          type: 'select',
          required: true,
          defaultValue: 'GET',
          options: ['GET', 'POST'].map(method => ({ label: method, value: method })),
        },
        { key: 'pathParams', label: '请求路径', type: 'text', placeholder: '/query' },
        { key: 'queryParams', label: '查询参数', type: 'textarea', placeholder: '{}' },
        { key: 'headerParams', label: '请求头', type: 'textarea', placeholder: '{}' },
        { key: 'bodyParams', label: '请求体', type: 'textarea', placeholder: '{}' },
      ]
    case DataSourceType.Csv:
      return [
        { key: 'filePath', label: '文件路径', type: 'text', required: true, placeholder: 'demo/export.csv' },
        {
          key: 'encoding',
          label: '文件编码',
          type: 'select',
          defaultValue: 'auto',
          options: [
            { label: '自动识别', value: 'auto' },
            { label: 'UTF-8', value: 'utf8' },
            { label: 'GBK', value: 'gbk' },
          ],
        },
      ]
  }
}

/**
 * 获取所有数据源类型的表单字段定义
 */
export function getDataSourceTypeMetas(): DataSourceTypeMeta[] {
  return DataSourceTypeOrder.map(type => ({
    type,
    label: DataSourceTypeLabel[type],
    fields: getFields(type),
  }))
}

/**
 * 获取单个数据源类型的字段定义
 */
export function getDataSourceFields(type: DataSourceType): DataSourceField[] {
  return getFields(type)
}

/**
 * 判断字段是否以 JSON 文本保存
 */
export function isJsonField(key: string): boolean {
  return JSON_FIELDS.includes(key)
}
