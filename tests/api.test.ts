import {
  afterAll,
  afterEach,
  beforeAll,
  describe,
  expect,
  test,
} from 'bun:test'
import fetchMock from 'fetch-mock'

import { createRequest, ErrorCode, QuoteStatus, SeedpayAPI } from '../src'

import type {
  AssetsResponse,
  QuoteParams,
  QuotePreviewParams,
  QuotePreviewResponse,
  QuoteResponse,
  RequestParams,
  RequestResponse,
} from '../src'

const baseURL = 'https://example.com'
const api = SeedpayAPI(baseURL)

const params: RequestParams = {
  recipient: '0x1111111111111111111111111111111111111111',
  asset: 'arbitrum.usdc',
  amount: '10000000',
}

const request = createRequest(params)
const requestResponse: RequestResponse = {
  request,
  transactions: [],
  settled: false,
}

const quotePreviewParams: QuotePreviewParams = {
  asset: 'ethereum.eth',
  method: 'ethereum.eth',
  amount: '10000',
}

const quotePreview: QuotePreviewResponse = {
  preview: { amount: '10000000', estimatedTime: 30 },
}

const quoteParams: QuoteParams = {
  request,
  method: 'arbitrum.usdc',
  refundRecipient: '0x2222222222222222222222222222222222222222',
}

const quote: QuoteResponse = {
  quote: {
    ref: 'ref',
    request,
    method: 'arbitrum.usdc',
    amount: '10000000',
    payment: {
      amount: '10000000',
      details: params.recipient,
      meta: null,
    },
    refund: {
      recipient: quoteParams.refundRecipient,
      amount: '0',
      reason: null,
    },
    status: QuoteStatus.waiting,
    expiresAt: '2026-11-08T15:25:00.000Z',
    deadlineAt: '2026-11-08T15:25:00.000Z',
    createdAt: '2026-11-08T15:25:00.000Z',
    updatedAt: '2026-11-08T15:25:00.000Z',
  },
}

const assets: AssetsResponse = {
  assets: [
    {
      asset: 'arbitrum.usdc',
      meta: {
        network: 'arbitrum',
        name: 'USD Coin',
        symbol: 'USDC',
        decimals: 6,
        ref: '0xaf88d065e77c8cC2239327C5EDb3A432268e5831',
      },
      prices: [{ currency: 'USD', price: 1 }],
    },
  ],
}

beforeAll(() => fetchMock.mockGlobal())
afterAll(() => fetchMock.unmockGlobal())

afterEach(() => {
  fetchMock.removeRoutes()
  fetchMock.clearHistory()
})

describe('API', () => {
  test('Get assets', async () => {
    fetchMock.get(`${baseURL}/v1/assets`, assets)

    expect(await api.getAssets()).toEqual(assets)
  })

  test('Create request', async () => {
    fetchMock.post(`${baseURL}/v1/requests`, requestResponse)

    expect(await api.createRequest(params)).toEqual(requestResponse)
  })

  test('Get request', async () => {
    fetchMock.get(`${baseURL}/v1/requests/${request.id}`, requestResponse)

    expect(await api.getRequest(request.id)).toEqual(requestResponse)
  })

  test('Get not found request', async () => {
    fetchMock.get(`${baseURL}/v1/requests/missing`, {
      body: null,
      status: 404,
    })

    expect(await api.getRequest('missing')).toBe(null)
  })

  test('Get request throws on error', async () => {
    fetchMock.get(`${baseURL}/v1/requests/error`, { status: 502 })

    expect(api.getRequest('error')).rejects.toThrow()
  })

  test('Preview quote', async () => {
    fetchMock.get(`begin:${baseURL}/v1/quotes/preview`, quotePreview)

    expect(await api.previewQuote(quotePreviewParams)).toEqual(quotePreview)
  })

  test('Create quote', async () => {
    fetchMock.post(`${baseURL}/v1/quotes`, quote)

    expect(await api.createQuote(quoteParams)).toEqual(quote)
  })

  test('Get quote', async () => {
    fetchMock.get(`${baseURL}/v1/quotes/ref`, quote)

    expect(await api.getQuote('ref')).toEqual(quote)
  })

  test('Get not found quote', async () => {
    fetchMock.get(`${baseURL}/v1/quotes/missing`, {
      body: null,
      status: 404,
    })

    expect(await api.getQuote('missing')).toBe(null)
  })

  test('Get quote throws on error', async () => {
    fetchMock.get(`${baseURL}/v1/quotes/error`, { status: 502 })

    expect(api.getQuote('error')).rejects.toThrow()
  })

  test('Validate request params', () => {
    const call = () => api.createRequest({ ...params, amount: 'invalid' })

    expect(call).toThrow(ErrorCode.INVALID_AMOUNT)
  })

  test('Validate quote preview params', () => {
    const call = () =>
      api.previewQuote({ ...quotePreviewParams, amount: '-1000' })

    expect(call).toThrow(ErrorCode.INVALID_AMOUNT)
  })

  test('Validate quote params', () => {
    const call = () =>
      api.createQuote({ ...quoteParams, method: 'invalid.asset' as never })

    expect(call).toThrow(ErrorCode.INVALID_ASSET)
  })

  test('Validate request integrity in quote params', () => {
    const invalidRequest = { ...request, amount: '1' }
    const call = () =>
      api.createQuote({ ...quoteParams, request: invalidRequest })

    expect(call).toThrow(ErrorCode.INVALID_REQUEST)
  })
})
