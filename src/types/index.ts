export interface ColumnInfo {
  name: string;
  type: string;
}

export interface FileData {
  rows: Record<string, unknown>[];
  columns: ColumnInfo[];
  total_rows: number;
  total_columns: number;
  file_name: string;
  file_size: number;
  statistics?: Record<string, ColumnStatistics>;
}

export interface ColumnStatistics {
  count: number;
  unique: number;
  missing: number;
  type: string;
  min?: number;
  max?: number;
  mean?: number;
}

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export interface OperationResult {
  success: boolean;
  data?: unknown;
  message?: string;
  code?: string;
}
