import { useState, useCallback } from 'react'
import type { Transaction } from '../types'
import * as storage from '../utils/storage'

export function useTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>(() => storage.getAll())

  const refresh = useCallback(() => {
    setTransactions(storage.getAll())
  }, [])

  const add = useCallback(
    (transaction: Transaction) => {
      storage.addOne(transaction)
      refresh()
    },
    [refresh],
  )

  const remove = useCallback(
    (id: string) => {
      storage.deleteOne(id)
      refresh()
    },
    [refresh],
  )

  const update = useCallback(
    (transaction: Transaction) => {
      storage.updateOne(transaction)
      refresh()
    },
    [refresh],
  )

  return { transactions, add, remove, update, refresh }
}
