import { useNavigate } from 'react-router-dom'
import type { Transaction } from '../types'
import MonthlySummary from '../components/MonthlySummary'
import RecordList from '../components/RecordList'
import { useTransactions } from '../hooks/useTransactions'
import { todayStr } from '../utils/format'

export default function Home() {
  const { transactions, remove } = useTransactions()
  const navigate = useNavigate()

  const currentYearMonth = todayStr().slice(0, 7)

  const handleEdit = (transaction: Transaction) => {
    navigate('/add', { state: { transaction } })
  }

  return (
    <div className="space-y-4">
      <MonthlySummary transactions={transactions} yearMonth={currentYearMonth} />
      <RecordList transactions={transactions} onDelete={remove} onEdit={handleEdit} />
    </div>
  )
}
