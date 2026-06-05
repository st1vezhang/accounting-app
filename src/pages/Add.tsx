import { useNavigate, useLocation } from 'react-router-dom'
import type { Transaction } from '../types'
import AddForm from '../components/AddForm'
import { useTransactions } from '../hooks/useTransactions'
import { useToast } from '../hooks/useToast'

export default function Add() {
  const { add, update } = useTransactions()
  const navigate = useNavigate()
  const location = useLocation()
  const { showToast } = useToast()

  const editingTransaction = (location.state as { transaction?: Transaction })?.transaction ?? null

  const handleSubmit = (t: Transaction) => {
    if (editingTransaction) {
      update(t)
      showToast('记录已更新')
    } else {
      add(t)
      showToast('记录已保存')
    }
    navigate('/')
  }

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-gray-800">
        {editingTransaction ? '编辑记录' : '记一笔'}
      </h2>
      <AddForm onSubmit={handleSubmit} initial={editingTransaction} />
    </div>
  )
}
