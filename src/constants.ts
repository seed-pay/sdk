import { Asset, Network, Provider } from './assets/enums'
import { QuoteStatus } from './quotes/enums'
import { TransactionStatus } from './transactions/enums'

export const SEEDPAY_URL = 'https://seedpay.io'
export const SEEDPAY_PAY_URL = 'https://seedpay.io/pay'
export const SEEDPAY_API_URL = 'https://api.seedpay.io'

export const PROVIDERS = Object.keys(Provider) as [Provider]
export const NETWORKS = Object.keys(Network) as [Network]
export const ASSETS = Object.keys(Asset) as [Asset]
export const QUOTE_STATUSES = Object.keys(QuoteStatus) as [QuoteStatus]
export const TRANSACTION_STATUSES = Object.keys(TransactionStatus) as [
  TransactionStatus,
]
