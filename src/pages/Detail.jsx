import { useParams } from 'react-router-dom'

export default function Detail() {
  const { id } = useParams()

  return (
    <div>
      <h1>Детальная страница</h1>
      <h2>ID: {id}</h2>
    </div>
  )
}
