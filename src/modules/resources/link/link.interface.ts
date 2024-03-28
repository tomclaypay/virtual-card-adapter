export interface Link extends Document {
  ref: string
  type: string
  callbackUrl: string
  paymentMethodId: string
  paymentRequestId: string
  payoutId: string
  createdAt: string
  updatedAt: string
}
