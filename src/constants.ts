import {
  Asset,
  IntentType,
  Network,
  Provider,
  QuoteStatus,
  TransactionStatus,
} from './enums'

import type { AssetMeta, NetworkMeta } from './types'

export const API_BASE_URL = 'https://api.seedpay.io'
export const SEEDPAY_URL = 'https://seedpay.io'

export const DEPOSIT_WINDOW = 900_000 // 15 min

export const NETWORK_META: Record<Network, NetworkMeta> = {
  arbitrum: {
    name: 'Arbitrum',
    symbol: 'ARB',
    asset: 'arbitrum.eth',
    buffer: 300_000, // 5 min
  },
  base: {
    name: 'Base',
    symbol: 'BASE',
    asset: 'base.eth',
    buffer: 300_000, // 5 min
  },
  bitcoin: {
    name: 'Bitcoin',
    symbol: 'BTC',
    asset: 'bitcoin.btc',
    buffer: 3_600_000, // 60 min
  },
  bsc: {
    name: 'BNB Smart Chain',
    symbol: 'BNB',
    asset: 'bsc.bnb',
    buffer: 300_000, // 5 min
  },
  ethereum: {
    name: 'Ethereum',
    symbol: 'ETH',
    asset: 'ethereum.eth',
    buffer: 600_000, // 10 min
  },
  monad: {
    name: 'Monad',
    symbol: 'MON',
    asset: 'monad.mon',
    buffer: 300_000, // 5 min
  },
  polygon: {
    name: 'Polygon',
    symbol: 'POL',
    asset: 'polygon.pol',
    buffer: 300_000, // 5 min
  },
  solana: {
    name: 'Solana',
    symbol: 'SOL',
    asset: 'solana.sol',
    buffer: 300_000, // 5 min
  },
  tron: {
    name: 'Tron',
    symbol: 'TRX',
    asset: 'tron.trx',
    buffer: 300_000, // 5 min
  },
} as const

export const ASSET_META: Record<Asset, AssetMeta> = {
  'arbitrum.eth': {
    network: Network.arbitrum,
    name: 'Ethereum',
    symbol: 'ETH',
    decimals: 18,
    ref: 'arbitrum.eth',
  },
  'arbitrum.usdc': {
    network: Network.arbitrum,
    name: 'USD Coin',
    symbol: 'USDC',
    decimals: 6,
    ref: '0xaf88d065e77c8cC2239327C5EDb3A432268e5831',
  },
  'arbitrum.usdt': {
    network: Network.arbitrum,
    name: 'Tether USD',
    symbol: 'USDT',
    decimals: 6,
    ref: '0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9',
  },
  'arbitrum.weth': {
    network: Network.arbitrum,
    name: 'Wrapped Ether',
    symbol: 'WETH',
    decimals: 18,
    ref: '0x82aF49447D8a07e3bd95BD0d56f35241523fBab1',
  },
  'base.cbbtc': {
    network: Network.base,
    name: 'Coinbase Wrapped BTC',
    symbol: 'cbBTC',
    decimals: 8,
    ref: '0xcbB7C0000aB88B473b1f5aFd9ef808440eed33Bf',
  },
  'base.eth': {
    network: Network.base,
    name: 'Ethereum',
    symbol: 'ETH',
    decimals: 18,
    ref: 'base.eth',
  },
  'base.usdc': {
    network: Network.base,
    name: 'USD Coin',
    symbol: 'USDC',
    decimals: 6,
    ref: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
  },
  'base.weth': {
    network: Network.base,
    name: 'Wrapped Ether',
    symbol: 'WETH',
    decimals: 18,
    ref: '0x4200000000000000000000000000000000000006',
  },
  'bitcoin.btc': {
    network: Network.bitcoin,
    name: 'Bitcoin',
    symbol: 'BTC',
    decimals: 8,
    ref: 'bitcoin.btc',
  },
  'bsc.bnb': {
    network: Network.bsc,
    name: 'BNB',
    symbol: 'BNB',
    decimals: 18,
    ref: 'bsc.bnb',
  },
  'bsc.usdc': {
    network: Network.bsc,
    name: 'USD Coin',
    symbol: 'USDC',
    decimals: 18,
    ref: '0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d',
  },
  'bsc.usdt': {
    network: Network.bsc,
    name: 'Tether USD',
    symbol: 'USDT',
    decimals: 18,
    ref: '0x55d398326f99059fF775485246999027B3197955',
  },
  'ethereum.cbbtc': {
    network: Network.ethereum,
    name: 'Coinbase Wrapped BTC',
    symbol: 'cbBTC',
    decimals: 8,
    ref: '0xcBb7C0000aB88B473b1f5aFd9ef808440eEd33Bf',
  },
  'ethereum.dai': {
    network: Network.ethereum,
    name: 'Dai Stablecoin',
    symbol: 'DAI',
    decimals: 18,
    ref: '0x6B175474E89094C44Da98b954EedeAC495271d0F',
  },
  'ethereum.eth': {
    network: Network.ethereum,
    name: 'Ethereum',
    symbol: 'ETH',
    decimals: 18,
    ref: 'ethereum.eth',
  },
  'ethereum.usdc': {
    network: Network.ethereum,
    name: 'USD Coin',
    symbol: 'USDC',
    decimals: 6,
    ref: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',
  },
  'ethereum.usdt': {
    network: Network.ethereum,
    name: 'Tether USD',
    symbol: 'USDT',
    decimals: 6,
    ref: '0xdAC17F958D2ee523a2206206994597C13D831ec7',
  },
  'ethereum.wbtc': {
    network: Network.ethereum,
    name: 'Wrapped BTC',
    symbol: 'WBTC',
    decimals: 8,
    ref: '0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599',
  },
  'ethereum.weth': {
    network: Network.ethereum,
    name: 'Wrapped Ether',
    symbol: 'WETH',
    decimals: 18,
    ref: '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2',
  },
  'ethereum.xaut': {
    network: Network.ethereum,
    name: 'Tether Gold',
    symbol: 'XAUt',
    decimals: 6,
    ref: '0x68749665FF8D2d112Fa859AA293F07A622782F38',
  },
  'monad.mon': {
    network: Network.monad,
    name: 'Monad',
    symbol: 'MON',
    decimals: 18,
    ref: 'monad.mon',
  },
  'monad.usdc': {
    network: Network.monad,
    name: 'USD Coin',
    symbol: 'USDC',
    decimals: 6,
    ref: '0x754704Bc059F8C67012fEd69BC8A327a5aafb603',
  },
  'monad.usdt': {
    network: Network.monad,
    name: 'Tether USD',
    symbol: 'USDT',
    decimals: 6,
    ref: '0xe7cd86e13AC4309349F30B3435a9d337750fC82D',
  },
  'polygon.pol': {
    network: Network.polygon,
    name: 'Polygon Ecosystem Token',
    symbol: 'POL',
    decimals: 18,
    ref: 'polygon.pol',
  },
  'polygon.usdc': {
    network: Network.polygon,
    name: 'USD Coin',
    symbol: 'USDC',
    decimals: 6,
    ref: '0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359',
  },
  'polygon.usdt': {
    network: Network.polygon,
    name: 'Tether USD',
    symbol: 'USDT',
    decimals: 6,
    ref: '0xc2132D05D31c914a87C6611C10748AEb04B58e8F',
  },
  'polygon.weth': {
    network: Network.polygon,
    name: 'Wrapped Ether',
    symbol: 'WETH',
    decimals: 18,
    ref: '0x7ceB23fD6bC0adD59E62ac25578270cFf1b9f619',
  },
  'solana.sol': {
    network: Network.solana,
    name: 'Solana',
    symbol: 'SOL',
    decimals: 9,
    ref: 'solana.sol',
  },
  'solana.usdc': {
    network: Network.solana,
    name: 'USD Coin',
    symbol: 'USDC',
    decimals: 6,
    ref: 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v',
  },
  'solana.usdt': {
    network: Network.solana,
    name: 'Tether USD',
    symbol: 'USDT',
    decimals: 6,
    ref: 'Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB',
  },
  'tron.trx': {
    network: Network.tron,
    name: 'TRON',
    symbol: 'TRX',
    decimals: 6,
    ref: 'tron.trx',
  },
  'tron.usdt': {
    network: Network.tron,
    name: 'Tether USD',
    symbol: 'USDT',
    decimals: 6,
    ref: 'TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t',
  },
} as const

export const PROVIDERS = Object.keys(Provider) as [Provider]
export const NETWORKS = Object.keys(Network) as [Network]
export const ASSETS = Object.keys(Asset) as [Asset]
export const INTENT_TYPES = Object.keys(IntentType) as [IntentType]
export const QUOTE_STATUSES = Object.keys(QuoteStatus) as [QuoteStatus]
export const TX_STATUSES = Object.keys(TransactionStatus) as [TransactionStatus]
