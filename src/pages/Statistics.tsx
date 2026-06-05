import { useMemo, useState } from 'react'
import { useTransactions } from '../hooks/useTransactions'
import MonthlySummary from '../components/MonthlySummary'
import { CATEGORY_ICONS } from '../utils/category'
import { formatCurrency, todayStr } from '../utils/format'

export default function Statistics() {
  const { transactions } = useTransactions()
  const [yearMonth, setYearMonth] = useState(todayStr().slice(0, 7))

  const { expenseBreakdown, incomeBreakdown } = useMemo(() => {
    let totalIncome = 0
    let totalExpense = 0
    const expenseMap: Record<string, number> = {}
    const incomeMap: Record<string, number> = {}

    for (const t of transactions) {
      if (!t.date.startsWith(yearMonth)) continue
      if (t.type === 'income') {
        totalIncome += t.amount
        incomeMap[t.category] = (incomeMap[t.category] || 0) + t.amount
      } else {
        totalExpense += t.amount
        expenseMap[t.category] = (expenseMap[t.category] || 0) + t.amount
      }
    }

    const breakdown = (map: Record<string, number>, total: number) =>
      Object.entries(map)
        .map(([cat, sum]) => ({ category: cat, amount: sum, percent: (sum / total) * 100 }))
        .sort((a, b) => b.amount - a.amount)

    return {
      totalIncome,
      totalExpense,
      expenseBreakdown: breakdown(expenseMap, totalExpense),
      incomeBreakdown: breakdown(incomeMap, totalIncome),
    }
  }, [transactions, yearMonth])

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-800">月度统计</h2>
        <input
          type="month"
          value={yearMonth}
          onChange={(e) => setYearMonth(e.target.value)}
          className="rounded-lg border border-gray-200 px-3 py-1.5 text-sm text-gray-700 outline-none focus:border-blue-400"
        />
      </div>

      <MonthlySummary transactions={transactions} yearMonth={yearMonth} />

      {/* Expense breakdown */}
      <div>
        <h3 className="mb-2 text-sm font-medium text-gray-600">支出分类</h3>
        {expenseBreakdown.length === 0 ? (
          <p className="text-xs text-gray-400">本月暂无支出记录</p>
        ) : (
          <div className="space-y-2">
            {expenseBreakdown.map((item) => (
              <div key={item.category} className="flex items-center gap-3">
                <span className="text-lg">{CATEGORY_ICONS[item.category]}</span>
                <span className="flex-1 text-sm text-gray-700">{item.category}</span>
                <span className="text-sm font-medium text-gray-800">
                  ¥{formatCurrency(item.amount)}
                </span>
                <span className="w-12 text-right text-xs text-gray-400">
                  {item.percent.toFixed(1)}%
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Income breakdown */}
      <div>
        <h3 className="mb-2 text-sm font-medium text-gray-600">收入分类</h3>
        {incomeBreakdown.length === 0 ? (
          <p className="text-xs text-gray-400">本月暂无收入记录</p>
        ) : (
          <div className="space-y-2">
            {incomeBreakdown.map((item) => (
              <div key={item.category} className="flex items-center gap-3">
                <span className="text-lg">{CATEGORY_ICONS[item.category]}</span>
                <span className="flex-1 text-sm text-gray-700">{item.category}</span>
                <span className="text-sm font-medium text-green-600">
                  ¥{formatCurrency(item.amount)}
                </span>
                <span className="w-12 text-right text-xs text-gray-400">
                  {item.percent.toFixed(1)}%
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
