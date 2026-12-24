import * as v from 'valibot'

import { sha256 } from '@noble/hashes/sha2.js'
import { concatBytes, utf8ToBytes } from '@noble/hashes/utils.js'
import { parse, stringify, v7 } from 'uuid'

import { ASSET_META } from '../assets'
import { requestParamsSchema, requestSchema } from '../requests'

import type { Request, RequestParams } from '../requests'

const HASH_BYTES = 5
const NONCE_BYTES = 11
const SEPARATOR = '|'

const hashRequest = (params: RequestParams, nonce: Uint8Array): Uint8Array => {
  const { asset, amount, recipient } = params

  const payloadStr = [ASSET_META[asset].ref, amount, recipient]
  const payload = utf8ToBytes(payloadStr.join(SEPARATOR))

  return sha256(concatBytes(payload, nonce)).slice(0, HASH_BYTES)
}

export const createRequest = (params: RequestParams): Request => {
  const input = v.parse(requestParamsSchema, params)

  const idBytes = parse(v7())
  const nonce = idBytes.slice(0, NONCE_BYTES)
  const hash = hashRequest(input, nonce)

  idBytes.set(hash, NONCE_BYTES)

  return { id: stringify(idBytes), ...input }
}

export const isRequest = (params: unknown): boolean => {
  try {
    const input = v.parse(requestSchema, params)
    const { id, ...payload } = input
    const idBytes = parse(id)
    const nonce = idBytes.slice(0, NONCE_BYTES)
    const hash = hashRequest(payload, nonce)

    const valid = hash.every((x, index) => x === idBytes[NONCE_BYTES + index])

    return valid
  } catch {
    return false
  }
}
