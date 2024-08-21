import { randomInt } from 'crypto'
import fetch from 'node-fetch'

export function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export function fibonacci(number: number) {
  let n1 = 0
  let n2 = 1
  let nextTerm = 0
  const fibs = []
  for (let i = 1; i <= number; i++) {
    fibs.push(n1)
    nextTerm = n1 + n2
    n1 = n2
    n2 = nextTerm
  }
  return fibs
}

export function generateCode() {
  const uuid = randomInt(100000, 999999)
  return uuid.toString()
}

export async function getServerIP() {
  const res = await fetch('https://api.ipify.org/?format=json')
  const ipData = await res.json()
  return ipData.ip
}

export function generateRandomCode(prefixCode: string, suffixCode: string) {
  const uuid = randomInt(100000, 999999)
  return `${prefixCode}${uuid.toString()}${suffixCode}`
}

export function generateVietQRURL(
  bankCode: string,
  accountNumber: string,
  amount: number,
  accountName: string,
  addInfo?: string
) {
  switch (bankCode) {
    case 'PV':
      bankCode = 'PVCB'
      break
    case 'WOORI':
      bankCode = 'WVN'
      break
    case 'VIETCAPITAL':
      bankCode = 'VCCB'
      break
    default:
      break
  }
  const vietQRBaseUrl = 'https://img.vietqr.io/image/'
  const vietQRUrl =
    vietQRBaseUrl +
    bankCode +
    '-' +
    accountNumber +
    '-print.png' +
    '?amount=' +
    amount +
    '&accountName=' +
    accountName +
    `${addInfo ? `&addInfo=${addInfo}` : ''}`

  return vietQRUrl
}
