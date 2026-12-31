export interface MetadataTreeNodeData {
  key: string
  type: 'database' | 'schema' | 'table'
  name: string
  database: string
  schema: string
  objectType?: 'table' | 'view'
  comment?: string
  expanded: boolean
  loaded: boolean
  loading: boolean
  error: string
  children: MetadataTreeNodeData[]
}
