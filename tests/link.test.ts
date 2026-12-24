import { describe, expect, test } from 'bun:test'

import { createRequest, toLink } from '../src'

const request = createRequest({
  recipient: '0x1111111111111111111111111111111111111111',
  asset: 'arbitrum.usdc',
  amount: '10000000',
})

describe('Links', () => {
  test('Build query string without url', () => {
    const result = toLink({ request, extra: null, url: null })

    expect(result.startsWith('?')).toBe(true)
    expect(Object.fromEntries(new URLSearchParams(result))).toEqual(request)
  })

  test('Build URL with query params', () => {
    const result = new URL(toLink({ request, extra: null, url: 'https://example.com' }))

    expect(result.origin).toBe('https://example.com')
    expect(result.searchParams.get('id')).toBe(request.id)
    expect(result.searchParams.get('asset')).toBe(request.asset)
    expect(result.searchParams.get('amount')).toBe(request.amount)
    expect(result.searchParams.get('recipient')).toBe(request.recipient)
  })

  test('Preserve existing query params', () => {
    const result = new URL(
      toLink({ request, extra: null, url: 'https://example.com?theme=dark' })
    )

    expect(result.searchParams.get('theme')).toBe('dark')
    expect(result.searchParams.get('id')).toBe(request.id)
  })

  test('Override existing query params', () => {
    const result = new URL(
      toLink({ request, extra: null, url: 'https://example.com?amount=100' })
    )

    expect(result.searchParams.get('amount')).toBe(request.amount)
  })

  test('Include additional params', () => {
    const result = toLink({
      request,
      extra: { success: 'https://example.com/success' },
    })

    expect(new URLSearchParams(result).get('success')).toBe(
      'https://example.com/success'
    )
  })

  test('Exclude undefined params', () => {
    const result = toLink({
      request,
      extra: { success: undefined, displayLabel: '' },
    })

    expect(new URLSearchParams(result).has('success')).toBe(false)
    expect(new URLSearchParams(result).has('displayLabel')).toBe(false)
  })

  test('Resolve relative URL paths', () => {
    const result = toLink({ request, url: '/pay' })

    expect(result.startsWith('/pay?')).toBe(true)
    expect(new URLSearchParams(result.slice(result.indexOf('?'))).get('id')).toBe(
      request.id
    )
  })
})
