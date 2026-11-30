export const Provider = {
  near: 'near',
} as const

export const Network = {
  arbitrum: 'arbitrum',
  base: 'base',
  bsc: 'bsc',
  bitcoin: 'bitcoin',
  ethereum: 'ethereum',
  monad: 'monad',
  polygon: 'polygon',
  solana: 'solana',
  tron: 'tron',
} as const

export const Asset = {
  // arbitrum
  'arbitrum.eth': 'arbitrum.eth',
  'arbitrum.usdc': 'arbitrum.usdc',
  'arbitrum.usdt': 'arbitrum.usdt',
  'arbitrum.weth': 'arbitrum.weth',
  // base
  'base.eth': 'base.eth',
  'base.cbbtc': 'base.cbbtc',
  'base.usdc': 'base.usdc',
  'base.weth': 'base.weth',
  // bsc
  'bsc.bnb': 'bsc.bnb',
  'bsc.usdc': 'bsc.usdc',
  'bsc.usdt': 'bsc.usdt',
  // bitcoin
  'bitcoin.btc': 'bitcoin.btc',
  // ethereum
  'ethereum.cbbtc': 'ethereum.cbbtc',
  'ethereum.dai': 'ethereum.dai',
  'ethereum.eth': 'ethereum.eth',
  'ethereum.usdc': 'ethereum.usdc',
  'ethereum.usdt': 'ethereum.usdt',
  'ethereum.wbtc': 'ethereum.wbtc',
  'ethereum.weth': 'ethereum.weth',
  'ethereum.xaut': 'ethereum.xaut',
  // monad
  'monad.mon': 'monad.mon',
  'monad.usdc': 'monad.usdc',
  'monad.usdt': 'monad.usdt',
  //polygon
  'polygon.pol': 'polygon.pol',
  'polygon.usdc': 'polygon.usdc',
  'polygon.usdt': 'polygon.usdt',
  'polygon.weth': 'polygon.weth',
  // solana
  'solana.sol': 'solana.sol',
  'solana.usdc': 'solana.usdc',
  'solana.usdt': 'solana.usdt',
  // tron
  'tron.trx': 'tron.trx',
  'tron.usdt': 'tron.usdt',
} as const satisfies { [K in `${Network}.${string}`]?: K }

export const IntentType = {
  exact_out: 'exact_out',
} as const

export const QuoteStatus = {
  waiting: 'waiting',
  partial: 'partial',
  processing: 'processing',
  success: 'success',
  expired: 'expired',
  underpaid: 'underpaid',
  refunding: 'refunding',
  refunded: 'refunded',
  failed: 'failed',
} as const

export const TransactionStatus = {
  unknown: 'unknown',
  success: 'success',
  refunded: 'refunded',
  failed: 'failed',
} as const

export type Asset = (typeof Asset)[keyof typeof Asset]
export type Provider = (typeof Provider)[keyof typeof Provider]
export type Network = (typeof Network)[keyof typeof Network]
export type IntentType = (typeof IntentType)[keyof typeof IntentType]
export type QuoteStatus = (typeof QuoteStatus)[keyof typeof QuoteStatus]
export type TransactionStatus =
  (typeof TransactionStatus)[keyof typeof TransactionStatus]
