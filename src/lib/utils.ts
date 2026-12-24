import { validateWalletAddress } from 'blockchain-wallet-validator'
import {
  formatUnits as formatUnitsBigInt,
  parseUnits as parseUnitsBigInt,
} from 'micro-eth-signer/utils.js'

import { Network } from '../assets'

export const formatUnits = (value: string, precision: number) =>
  formatUnitsBigInt(BigInt(value), precision)

export const parseUnits = (value: string, precision: number) =>
  String(parseUnitsBigInt(value, precision))

const map: Record<Network, string> = {
  [Network.arbitrum]: 'evm',
  [Network.base]: 'evm',
  [Network.bsc]: 'evm',
  [Network.bitcoin]: 'btc',
  [Network.ethereum]: 'evm',
  [Network.monad]: 'evm',
  [Network.polygon]: 'evm',
  [Network.solana]: 'sol',
  [Network.tron]: 'tron',
} as const

export const isDestination = (network: Network, destination: string): boolean =>
  validateWalletAddress(destination, { network: [map[network]] }, true).isValid
