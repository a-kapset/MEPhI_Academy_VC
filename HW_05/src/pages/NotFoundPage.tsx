import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="rounded-lg bg-white p-6 text-center shadow-sm">
      <h1 className="mb-2 text-2xl font-bold">Маршрут не найден</h1>
      <p className="mb-3 text-slate-600">Такой страницы в приложении нет.</p>
      <Link to="/" className="font-medium text-indigo-600 hover:underline">
        Перейти в каталог
      </Link>
    </section>
  )
}
