import * as v from 'valibot'

import { TransactionStatus } from './enums'

import { assetSchema, providerSchema } from '../assets'
import {
  amountSchema,
  paginationSchema,
  recipientSchema,
  timestampSchema,
  uuidSchema,
} from '../core'
import { requestSchema } from '../requests/schemas'

export const transactionStatusSchema = v.enum(TransactionStatus)

export const feeSchema = v.object({
  bps: v.number(),
  asset: assetSchema,
  amount: amountSchema,
  recipient: recipientSchema,
})

export const transactionSchema = v.object({
  id: uuidSchema,
  provider: providerSchema,
  request: requestSchema,

  origin: v.object({
    asset: assetSchema,
    amount: amountSchema,
    sources: v.array(recipientSchema),
    references: v.array(v.string()),
  }),

  destination: v.object({
    asset: assetSchema,
    amount: amountSchema,
    recipient: recipientSchema,
    references: v.array(v.string()),
  }),

  payment: v.object({
    amount: amountSchema,
    details: v.string(),
    meta: v.nullable(v.string()),
  }),

  refund: v.object({
    recipient: recipientSchema,
    amount: amountSchema,
    reason: v.nullable(v.string()),
  }),

  fees: v.array(feeSchema),

  status: transactionStatusSchema,
  expiresAt: timestampSchema,
  deadlineAt: timestampSchema,
  createdAt: timestampSchema,
  updatedAt: timestampSchema,
})

export const transactionResponseSchema = v.object({
  transaction: transactionSchema,
})

export const transactionsResponseSchema = v.object({
  transactions: v.array(transactionSchema),
  ...paginationSchema.entries,
})

export type Transaction = v.InferOutput<typeof transactionSchema>
export type TransactionResponse = v.InferOutput<
  typeof transactionResponseSchema
>
export type TransactionsResponse = v.InferOutput<
  typeof transactionsResponseSchema
>
