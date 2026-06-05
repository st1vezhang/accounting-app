export interface Transaction {
  id: string
  amount: number
  type: 'income' | 'expense'
  category: string
  note: string
  date: string // YYYY-MM-DD
}
