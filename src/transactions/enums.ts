export const TransactionStatus = {
  unknown: 'unknown',
  success: 'success',
  refunded: 'refunded',
  failed: 'failed',
} as const

export type TransactionStatus =
  (typeof TransactionStatus)[keyof typeof TransactionStatus]
