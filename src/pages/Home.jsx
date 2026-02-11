import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div>
      <h1>Главная страница</h1>

      <Link to="/detail/10">
        Перейти на детальную страницу (id = 10)
      </Link>
    </div>
  )
}
