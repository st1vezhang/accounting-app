import type { Transaction } from '../types'
import { formatCurrency } from '../utils/format'

interface Props {
  transactions: Transaction[]
  yearMonth: string // YYYY-MM
}

export default function MonthlySummary({ transactions, yearMonth }: Props) {
  let totalIncome = 0
  let totalExpense = 0

  for (const t of transactions) {
    if (!t.date.startsWith(yearMonth)) continue
    if (t.type === 'income') totalIncome += t.amount
    else totalExpense += t.amount
  }

  const balance = totalIncome - totalExpense
  const [y, m] = yearMonth.split('-')

  return (
    <div className="rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 p-5 text-white shadow-md">
      <div className="mb-3 text-sm opacity-80">
        {Number(y)}年{Number(m)}月
      </div>
      <div className="flex justify-between">
        <div className="text-center">
          <div className="text-xs opacity-75">收入</div>
          <div className="mt-1 text-lg font-bold">¥{formatCurrency(totalIncome)}</div>
        </div>
        <div className="text-center">
          <div className="text-xs opacity-75">支出</div>
          <div className="mt-1 text-lg font-bold">¥{formatCurrency(totalExpense)}</div>
        </div>
        <div className="text-center">
          <div className="text-xs opacity-75">结余</div>
          <div className="mt-1 text-lg font-bold">¥{formatCurrency(balance)}</div>
        </div>
      </div>
    </div>
  )
}
