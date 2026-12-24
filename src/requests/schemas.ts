import * as v from 'valibot'

import { ASSET_META, assetSchema } from '../assets'
import { amountSchema, recipientSchema, urlSchema, uuidSchema } from '../core'
import { ErrorCode } from '../errors'
import { isDestination } from '../lib/utils'
import { TransactionStatus } from '../transactions/enums'

export const requestParamsSchema = v.pipe(
  v.object(
    {
      amount: amountSchema,
      asset: assetSchema,
      recipient: recipientSchema,
    },
    ErrorCode.INVALID_PARAMS
  ),
  v.forward(
    v.check(
      (input) =>
        isDestination(ASSET_META[input.asset].network, input.recipient),
      ErrorCode.INVALID_DESTINATION
    ),
    ['recipient']
  )
)

export const requestSchema = v.object(
  {
    id: uuidSchema,
    amount: amountSchema,
    asset: assetSchema,
    recipient: recipientSchema,
  },
  ErrorCode.INVALID_REQUEST
)

export const requestResponseSchema = v.object({
  request: requestSchema,
  transactions: v.array(
    v.object({ id: uuidSchema, status: v.enum(TransactionStatus) })
  ),
  settled: v.boolean(),
})

export const extraSchema = v.object(
  {
    displayAmount: v.optional(v.string()),
    displaySymbol: v.optional(v.string()),
    displayLabel: v.optional(v.string()),
    success: v.optional(urlSchema),
  },
  ErrorCode.INVALID_PARAMS
)

export type RequestParams = v.InferOutput<typeof requestParamsSchema>
export type Request = v.InferOutput<typeof requestSchema>
export type Extra = v.InferOutput<typeof extraSchema>

export type RequestResponse = v.InferOutput<typeof requestResponseSchema>
