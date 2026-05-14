import { Outlet, Link } from 'react-router-dom'

const users = [
  { id: '1', name: 'Alice' },
  { id: '2', name: 'Bob' },
  { id: '3', name: 'Carol' },
]

export default function Users() {
  return (
    <div>
      <h2>Users</h2>
      <p>Nested routes demo — select a user:</p>
      <ul className="users-list">
        {users.map((user) => (
          <li key={user.id} className="user-card">
            <Link to={user.id}>{user.name}</Link>
          </li>
        ))}
      </ul>
      <hr />
      <Outlet />
    </div>
  )
}
