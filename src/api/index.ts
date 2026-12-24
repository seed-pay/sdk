import { ofetch } from 'ofetch'
import * as v from 'valibot'

import { SEEDPAY_API_URL } from '../constants'
import { quoteParamsSchema, quotePreviewParamsSchema } from '../quotes'
import { requestParamsSchema } from '../requests'

import type { AssetsResponse } from '../assets'
import type {
  QuoteParams,
  QuotePreviewParams,
  QuotePreviewResponse,
  QuoteResponse,
} from '../quotes'
import type { RequestParams, RequestResponse } from '../requests'

export const SeedpayAPI = (baseURL: string = SEEDPAY_API_URL) => {
  const request = ofetch.create({ baseURL })

  return {
    getAssets: () => request<AssetsResponse>('/v1/assets'),

    createRequest: (params: RequestParams) => {
      v.parse(requestParamsSchema, params)
      return request<RequestResponse>('/v1/requests', {
        method: 'POST',
        body: params,
      })
    },

    getRequest: (id: string) =>
      request<RequestResponse | null>(`/v1/requests/${id}`).catch((error) => {
        if (error.status === 404) return null
        throw error
      }),

    previewQuote: (params: QuotePreviewParams) => {
      v.parse(quotePreviewParamsSchema, params)
      return request<QuotePreviewResponse>('/v1/quotes/preview', {
        query: params,
      })
    },

    createQuote: (params: QuoteParams) => {
      v.parse(quoteParamsSchema, params)
      return request<QuoteResponse>('/v1/quotes', {
        method: 'POST',
        body: params,
      })
    },

    getQuote: (ref: string) =>
      request<QuoteResponse | null>(`/v1/quotes/${ref}`).catch((error) => {
        if (error.status === 404) return null
        throw error
      }),
  }
}
