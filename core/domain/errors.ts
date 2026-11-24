export type ErrorCode =
  | "NO_TEXT"
  | "INSUFFICIENT_TEXT"
  | "PARSE_FAILED"
  | "AI_VALIDATION_FAILED";

export interface AppError {
  code: ErrorCode;
  message: string;
  debug?: string;
}
