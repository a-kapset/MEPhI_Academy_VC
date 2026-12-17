import { useState } from 'react'
import type { FormEvent } from 'react'

interface SearchFormProps {
  onSearch: (query: string) => void
}

export default function SearchForm({ onSearch }: SearchFormProps) {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const query = value.trim()

    if (query === '') {
      setError('Введите название товара')
      return
    }
    if (query.length < 2) {
      setError('Введите минимум 2 символа')
      return
    }

    setError('')
    onSearch(query)
  }

  function handleReset() {
    setValue('')
    setError('')
    onSearch('')
  }

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <label htmlFor="search" className="mb-1 block text-sm font-medium">
        Поиск по названию
      </label>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
        <div className="min-w-0 flex-1">
          <input
            id="search"
            type="text"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder="Например, phone"
            className="w-full min-w-0 rounded-md border border-slate-300 bg-white px-3 py-2 focus:border-indigo-500 focus:outline-none"
          />
          {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
        </div>
        <button
          type="submit"
          className="rounded-md bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700"
        >
          Найти
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="rounded-md border border-slate-300 bg-white px-4 py-2 font-medium hover:bg-slate-100"
        >
          Сбросить
        </button>
      </div>
    </form>
  )
}
