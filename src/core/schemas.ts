import * as v from 'valibot'

import { ErrorCode } from '../errors'

export const urlSchema = v.pipe(
  v.string(ErrorCode.INVALID_URL),
  v.url(ErrorCode.INVALID_URL)
)

export const uuidSchema = v.pipe(
  v.string(ErrorCode.INVALID_UUID),
  v.uuid(ErrorCode.INVALID_UUID)
)

export const amountSchema = v.pipe(
  v.string(ErrorCode.INVALID_AMOUNT),
  v.regex(/^(0|[1-9]\d*)$/, ErrorCode.INVALID_AMOUNT)
)

export const recipientSchema = v.pipe(
  v.string(ErrorCode.INVALID_DESTINATION),
  v.nonEmpty(ErrorCode.INVALID_DESTINATION)
)

export const timestampSchema = v.pipe(v.string(), v.isoTimestamp())

export const paginationSchema = v.object({
  page: v.number(),
  perPage: v.number(),
  total: v.number(),
})
