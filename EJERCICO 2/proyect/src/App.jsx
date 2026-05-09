import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Link, useParams, useNavigate } from 'react-router-dom'
import './App.css'

const API_URL = 'http://localhost:3000/users/api'

function App() {
  return (
    <Router>
      <div className="container">
        <h1>Gestión de Usuarios</h1>
        <nav>
          <Link to="/">Lista de Usuarios</Link>
          <Link to="/create">Crear Usuario</Link>
        </nav>
        <Routes>
          <Route path="/" element={<UserList />} />
          <Route path="/create" element={<UserForm />} />
          <Route path="/:id" element={<UserShow />} />
          <Route path="/:id/edit" element={<UserForm />} />
        </Routes>
      </div>
    </Router>
  )
}

function UserList() {
  const [users, setUsers] = useState([])
  const [alert, setAlert] = useState({ show: false, message: '', type: '' })
  const navigate = useNavigate()

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    try {
      const res = await fetch(`${API_URL}`, {
        headers: { 'Accept': 'application/json' }
      })
      if (!res.ok) {
        throw new Error(`Error: ${res.status}`)
      }
      const data = await res.json()
      setUsers(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error('Error fetching users:', error)
      setUsers([])
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar este usuario?')) {
      try {
        const res = await fetch(`${API_URL}/${id}`, {
          method: 'DELETE',
          headers: { 'Accept': 'application/json' }
        })
        const data = await res.json()
        if (res.ok) {
          setAlert({ show: true, message: 'Usuario eliminado exitosamente', type: 'success' })
          fetchUsers()
          setTimeout(() => setAlert({ show: false, message: '', type: '' }), 3000)
        } else {
          setAlert({ show: true, message: data.error || 'Error al eliminar', type: 'error' })
        }
      } catch (error) {
        setAlert({ show: true, message: 'Error de conexión', type: 'error' })
      }
    }
  }

  return (
    <>
      {alert.show && (
        <div className={`alert alert-${alert.type}`}>
          {alert.message}
        </div>
      )}
      <h2>Lista de Usuarios</h2>
      <ul className="user-list">
        {users.map(user => (
          <li key={user._id} className="user-item">
            <div>
              <strong>{user.name} {user.lastName}</strong><br />
              {user.email} - {user.phone}
            </div>
            <div className="btn-group">
              <Link to={`/${user._id}`} className="btn-view">Ver</Link>
              <Link to={`/${user._id}/edit`} className="btn-edit">Editar</Link>
              <button onClick={() => handleDelete(user._id)} className="btn-delete">Eliminar</button>
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}

function UserShow() {
  const { id } = useParams()
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    fetchUser()
  }, [id])

  const fetchUser = async () => {
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        headers: { 'Accept': 'application/json' }
      })
      const data = await res.json()
      setUser(data)
    } catch (error) {
      console.error('Error fetching user:', error)
    }
  }

  if (!user) return <p>Cargando...</p>

  return (
    <>
      <h2>Detalles del Usuario</h2>
      <div className="user-detail">
        <p><strong>Nombre:</strong> {user.name}</p>
        <p><strong>Apellido:</strong> {user.lastName}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Teléfono:</strong> {user.phone}</p>
      </div>
      <Link to={`/${user._id}/edit`} className="btn-edit" style={{marginRight: '10px'}}>Editar</Link>
      <Link to="/" className="btn-back">Volver</Link>
    </>
  )
}

function UserForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', lastName: '', email: '', password: '', phone: '' })
  const [loading, setLoading] = useState(false)
  const [alert, setAlert] = useState({ show: false, message: '', type: '' })

  useEffect(() => {
    if (id) {
      fetchUser()
    }
  }, [id])

  const fetchUser = async () => {
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        headers: { 'Accept': 'application/json' }
      })
      const data = await res.json()
      setForm(data)
    } catch (error) {
      console.error('Error fetching user:', error)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const method = id ? 'PUT' : 'POST'
      const url = id ? `${API_URL}/${id}` : API_URL
      const res = await fetch(url, {
        method,
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(form)
      })
      const data = await res.json()
      if (res.ok) {
        const mensaje = id ? 'Se actualizó correctamente' : 'Se guardó exitosamente'
        setAlert({ show: true, message: mensaje, type: 'success' })
        setTimeout(() => {
          navigate('/')
        }, 1500)
      } else {
        setAlert({ show: true, message: data.error || data.message || 'Error al guardar', type: 'error' })
      }
    } catch (error) {
      console.error('Error:', error)
      setAlert({ show: true, message: 'Error de conexión al servidor. Asegúrate de que el servidor Node.js esté ejecutándose en http://localhost:3000', type: 'error' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {alert.show && (
        <div className={`alert alert-${alert.type}`}>
          {alert.message}
        </div>
      )}
      <h2>{id ? 'Editar Usuario' : 'Crear Usuario'}</h2>
      <form onSubmit={handleSubmit} className="user-form">
        <input
          type="text"
          placeholder="Nombre"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Apellido"
          value={form.lastName}
          onChange={(e) => setForm({ ...form, lastName: e.target.value })}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Teléfono"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          required
        />
        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? 'Guardando...' : (id ? 'Actualizar' : 'Crear')} Usuario
        </button>
      </form>
      <Link to="/" className="btn-back">Volver</Link>
    </>
  )
}

export default App
