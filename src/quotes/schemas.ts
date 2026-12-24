import * as v from 'valibot'

import { QuoteStatus } from './enums'

import { ASSET_META, assetSchema } from '../assets'
import { amountSchema, recipientSchema, timestampSchema } from '../core'
import { ErrorCode } from '../errors'
import { requestSchema } from '../requests'

import { isRequest } from '../lib/requests'
import { isDestination } from '../lib/utils'

export const quoteStatusSchema = v.enum(QuoteStatus)

export const quotePreviewParamsSchema = v.object(
  {
    asset: assetSchema,
    method: assetSchema,
    amount: amountSchema,
  },
  ErrorCode.INVALID_PARAMS
)

export const quotePreviewSchema = v.object({
  amount: amountSchema,
  estimatedTime: v.number(),
})

export const quoteParamsSchema = v.pipe(
  v.object(
    {
      request: requestSchema,
      method: assetSchema,
      refundRecipient: recipientSchema,
    },
    ErrorCode.INVALID_PARAMS
  ),
  v.forward(
    v.check(({ request }) => isRequest(request), ErrorCode.INVALID_REQUEST),
    ['request']
  ),
  v.forward(
    v.check(
      ({ request, refundRecipient }) =>
        isDestination(ASSET_META[request.asset].network, refundRecipient),
      ErrorCode.INVALID_DESTINATION
    ),
    ['refundRecipient']
  )
)

export const quoteSchema = v.object({
  ref: v.string(),
  request: requestSchema,
  method: assetSchema,
  amount: amountSchema,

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

  status: quoteStatusSchema,
  expiresAt: timestampSchema,
  deadlineAt: timestampSchema,
  createdAt: timestampSchema,
  updatedAt: timestampSchema,
})

export const quotePreviewResponseSchema = v.object({
  preview: quotePreviewSchema,
})

export const quoteResponseSchema = v.object({
  quote: quoteSchema,
})

export type QuotePreviewParams = v.InferOutput<typeof quotePreviewParamsSchema>
export type QuotePreview = v.InferOutput<typeof quotePreviewSchema>

export type QuoteParams = v.InferOutput<typeof quoteParamsSchema>
export type Quote = v.InferOutput<typeof quoteSchema>

export type QuotePreviewResponse = v.InferOutput<
  typeof quotePreviewResponseSchema
>
export type QuoteResponse = v.InferOutput<typeof quoteResponseSchema>
