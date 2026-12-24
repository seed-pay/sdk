import * as v from 'valibot'

import { ErrorCode } from '../errors'
import { Asset, Network, Provider } from './enums'

export const providerSchema = v.enum(Provider, ErrorCode.INVALID_PROVIDER)

export const networkSchema = v.enum(Network, ErrorCode.INVALID_NETWORK)

export const assetSchema = v.enum(Asset, ErrorCode.INVALID_ASSET)

export const networkMetaSchema = v.object({
  name: v.string(),
  symbol: v.string(),
  asset: assetSchema,
  buffer: v.number(),
  deposit: v.number(),
})

export const assetMetaSchema = v.object({
  network: networkSchema,
  name: v.string(),
  symbol: v.string(),
  decimals: v.number(),
  ref: v.string(),
})

export const assetResponseSchema = v.object({
  asset: assetSchema,
  meta: assetMetaSchema,
  prices: v.array(
    v.object({
      currency: v.string(),
      price: v.number(),
    })
  ),
})

export const assetsResponseSchema = v.object({
  assets: v.array(assetResponseSchema),
})

export type NetworkMeta = v.InferOutput<typeof networkMetaSchema>
export type AssetMeta = v.InferOutput<typeof assetMetaSchema>

export type AssetResponse = v.InferOutput<typeof assetResponseSchema>
export type AssetsResponse = v.InferOutput<typeof assetsResponseSchema>
