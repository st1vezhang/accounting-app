import type { Transaction } from '../types'
import { CATEGORY_ICONS } from '../utils/category'
import { formatCurrency } from '../utils/format'

interface Props {
  transactions: Transaction[]
  onDelete: (id: string) => void
  onEdit: (transaction: Transaction) => void
}

function groupByDate(transactions: Transaction[]) {
  const groups: Record<string, Transaction[]> = {}
  for (const t of transactions) {
    const d = t.date
    if (!groups[d]) groups[d] = []
    groups[d].push(t)
  }
  return Object.entries(groups)
}

function formatDateLabel(dateStr: string): string {
  const [y, m, d] = dateStr.split('-')
  const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
  const date = new Date(Number(y), Number(m) - 1, Number(d))
  return `${Number(m)}月${Number(d)}日 ${weekdays[date.getDay()]}`
}

function handleDelete(id: string, onDelete: (id: string) => void) {
  if (window.confirm('确定删除这条记录吗？')) {
    onDelete(id)
  }
}

export default function RecordList({ transactions, onDelete, onEdit }: Props) {
  if (transactions.length === 0) {
    return (
      <div className="mt-20 text-center text-gray-400">
        <div className="text-5xl">📝</div>
        <p className="mt-3 text-sm">还没有记录，点击下方按钮记一笔吧</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {groupByDate(transactions).map(([date, items]) => (
        <div key={date}>
          <div className="mb-2 text-sm text-gray-500">{formatDateLabel(date)}</div>
          <div className="space-y-1.5">
            {items.map((t) => (
              <div
                key={t.id}
                onClick={() => onEdit(t)}
                className="flex cursor-pointer items-center justify-between rounded-lg bg-gray-50 px-3 py-2.5 transition-colors hover:bg-gray-100 active:bg-gray-200"
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-xl">{CATEGORY_ICONS[t.category] || '📦'}</span>
                  <div>
                    <div className="text-sm font-medium text-gray-800">{t.category}</div>
                    {t.note && (
                      <div className="max-w-32 truncate text-xs text-gray-400">{t.note}</div>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`text-sm font-semibold ${
                      t.type === 'income' ? 'text-green-600' : 'text-red-500'
                    }`}
                  >
                    {t.type === 'income' ? '+' : '-'}¥{formatCurrency(t.amount)}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      handleDelete(t.id, onDelete)
                    }}
                    className="text-xs text-gray-300 hover:text-red-400 transition-colors"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
