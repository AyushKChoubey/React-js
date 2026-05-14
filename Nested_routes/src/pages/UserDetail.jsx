import { useParams, Link } from 'react-router-dom'

export default function UserDetail() {
  const { id } = useParams()

  return (
    <div className="user-detail">
      <h3>User Detail</h3>
      <p>User ID: {id}</p>
      <p>This is a demo of URL parameters (useParams).</p>
      <Link to="/users">Back to users</Link>
    </div>
  )
}
