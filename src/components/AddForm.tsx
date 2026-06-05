import { useState } from 'react'
import type { Transaction } from '../types'
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES, CATEGORY_ICONS } from '../utils/category'
import { generateId } from '../utils/storage'
import { todayStr } from '../utils/format'

interface Props {
  onSubmit: (transaction: Transaction) => void
  initial?: Transaction | null
}

export default function AddForm({ onSubmit, initial }: Props) {
  const [type, setType] = useState<'income' | 'expense'>(initial?.type ?? 'expense')
  const [amount, setAmount] = useState(initial ? String(initial.amount) : '')
  const [category, setCategory] = useState(initial?.category ?? '')
  const [note, setNote] = useState(initial?.note ?? '')
  const [date, setDate] = useState(initial?.date ?? todayStr())

  const categories = type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const numAmount = parseFloat(amount)
    if (!numAmount || numAmount <= 0) return
    if (!category) return

    onSubmit({
      id: initial?.id ?? generateId(),
      amount: numAmount,
      type,
      category,
      note: note.trim(),
      date,
    })
  }

  const isValid = amount !== '' && parseFloat(amount) > 0 && category !== ''

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Type toggle */}
      <div className="flex rounded-lg bg-gray-100 p-1">
        {(['expense', 'income'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => {
              setType(t)
              setCategory('')
            }}
            className={`flex-1 rounded-md py-2 text-sm font-medium transition-colors ${
              type === t ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-500'
            }`}
          >
            {t === 'expense' ? '支出' : '收入'}
          </button>
        ))}
      </div>

      {/* Amount */}
      <div>
        <label className="mb-1 block text-sm text-gray-600">金额</label>
        <div className="flex items-center rounded-lg border border-gray-200 px-3 py-3 focus-within:border-blue-400 focus-within:ring-1 focus-within:ring-blue-400">
          <span className="mr-1 text-lg text-gray-400">¥</span>
          <input
            type="number"
            step="0.01"
            min="0"
            inputMode="decimal"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            className="w-full bg-transparent text-lg font-medium text-gray-800 placeholder-gray-300 outline-none"
            autoFocus
          />
        </div>
      </div>

      {/* Category */}
      <div>
        <label className="mb-2 block text-sm text-gray-600">分类</label>
        <div className="grid grid-cols-4 gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`flex flex-col items-center rounded-lg border py-2.5 transition-colors ${
                category === cat
                  ? 'border-blue-400 bg-blue-50 text-blue-700'
                  : 'border-gray-100 bg-gray-50 text-gray-600'
              }`}
            >
              <span className="text-xl">{CATEGORY_ICONS[cat]}</span>
              <span className="mt-1 text-xs">{cat}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Note */}
      <div>
        <label className="mb-1 block text-sm text-gray-600">备注（可选）</label>
        <input
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="例如：午餐外卖"
          className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm text-gray-800 placeholder-gray-300 outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400"
        />
      </div>

      {/* Date */}
      <div>
        <label className="mb-1 block text-sm text-gray-600">日期</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm text-gray-800 outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400"
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={!isValid}
        className={`w-full rounded-lg py-3 text-sm font-medium text-white transition-colors ${
          isValid
            ? 'bg-blue-500 hover:bg-blue-600 active:bg-blue-700'
            : 'cursor-not-allowed bg-gray-300'
        }`}
      >
        {initial ? '保存修改' : '记一笔'}
      </button>
    </form>
  )
}
