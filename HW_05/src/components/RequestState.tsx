interface RequestStateProps {
  status: 'loading' | 'error'
}

export default function RequestState({ status }: RequestStateProps) {
  if (status === 'loading') {
    return (
      <p role="status" className="rounded-lg bg-white p-4 text-center text-slate-600 shadow-sm">
        Загрузка товаров…
      </p>
    )
  }

  return (
    <p role="alert" className="rounded-lg bg-red-50 p-4 text-center font-medium text-red-700">
      Не удалось загрузить товары
    </p>
  )
}
