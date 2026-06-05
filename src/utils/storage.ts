import type { Transaction } from '../types'

const STORAGE_KEY = 'accounting-app-transactions'

function readAll(): Transaction[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as Transaction[]) : []
  } catch {
    return []
  }
}

function saveAll(transactions: Transaction[]): Transaction[] {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions))
  return transactions
}

export function getAll(): Transaction[] {
  return readAll().sort((a, b) => b.date.localeCompare(a.date))
}

export function addOne(transaction: Transaction): Transaction[] {
  return saveAll([transaction, ...readAll()])
}

export function deleteOne(id: string): Transaction[] {
  return saveAll(readAll().filter((t) => t.id !== id))
}

export function updateOne(transaction: Transaction): Transaction[] {
  return saveAll(readAll().map((t) => (t.id === transaction.id ? transaction : t)))
}

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
}
