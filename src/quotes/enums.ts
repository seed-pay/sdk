export const QuoteStatus = {
  waiting: 'waiting',
  partial: 'partial',
  processing: 'processing',
  success: 'success',
  expired: 'expired',
  underpaid: 'underpaid',
  refunding: 'refunding',
  refunded: 'refunded',
  failed: 'failed',
} as const

export type QuoteStatus = (typeof QuoteStatus)[keyof typeof QuoteStatus]
