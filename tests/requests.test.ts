import { describe, expect, test } from 'bun:test'
import { v7, validate, version } from 'uuid'

import { createRequest, ErrorCode, isRequest } from '../src'

import type { Asset, RequestParams } from '../src'

const params: RequestParams = {
  asset: 'arbitrum.usdc',
  amount: '10000000',
  recipient: '0x1111111111111111111111111111111111111111',
}

describe('Request', () => {
  test('Create request', () => {
    const request = createRequest(params)

    expect(validate(request.id)).toBe(true)
    expect(version(request.id)).toBe(7)
    expect(request.asset).toBe(params.asset)
    expect(request.amount).toBe(params.amount)
    expect(request.recipient).toBe(params.recipient)
    expect(isRequest(request)).toBe(true)
  })

  test('Create request generates unique ids', () => {
    const first = createRequest(params)
    const second = createRequest(params)

    expect(isRequest(first)).toBe(true)
    expect(isRequest(second)).toBe(true)
    expect(first.id).not.toBe(second.id)
    expect(validate(first.id)).toBe(true)
    expect(validate(second.id)).toBe(true)
  })

  test('Reject invalid amount', () => {
    const amounts = ['-1', 'abc', '1e3', '', '0.1234567']

    amounts.forEach((amount) => {
      const call = () => createRequest({ ...params, amount })
      expect(call).toThrow(ErrorCode.INVALID_AMOUNT)
    })
  })

  test('Reject invalid asset', () => {
    const asset = 'invalid.asset' as Asset
    const call = () => createRequest({ ...params, asset })

    expect(call).toThrow(ErrorCode.INVALID_ASSET)
  })

  test('Reject invalid recipient', () => {
    const recipient = 'invalid'
    const call = () => createRequest({ ...params, recipient })

    expect(call).toThrow(ErrorCode.INVALID_DESTINATION)
  })

  test('Reject modified id', () => {
    const request = { ...createRequest(params), id: v7() }

    expect(isRequest(request)).toBe(false)
    expect(isRequest({ ...createRequest(params), id: 'x' })).toBe(false)
  })

  test('Reject modified amount', () => {
    const request = createRequest(params)
    const invalidRequest = { ...request, amount: '0' }

    expect(isRequest(invalidRequest)).toBe(false)
  })

  test('Reject modified asset', () => {
    const request = createRequest(params)
    const asset: Asset = 'ethereum.usdc'
    const invalidRequest = { ...request, asset }

    expect(isRequest(invalidRequest)).toBe(false)
  })

  test('Reject modified recipient', () => {
    const recipient = '0x2222222222222222222222222222222222222222'
    const request = createRequest(params)
    const invalidRequest = { ...request, recipient }

    expect(isRequest(invalidRequest)).toBe(false)
  })
})
