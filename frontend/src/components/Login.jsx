import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { authAPI } from '../api' // Asegúrate de que la ruta a tu archivo api.js sea correcta

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await authAPI.login(email, password)
      
      // Guardamos el token que viene del backend
      // Nota: response.data.token depende de cómo devuelva los datos tu backend
      const token = response.data.token || response.data
      localStorage.setItem('token', token)
      
      // Redirigir al dashboard tras éxito
      navigate('/dashboard')
    } catch (err) {
      console.error('Error login:', err)
      // Manejo de errores flexible: intenta leer el mensaje del servidor, si no, uno genérico
      setError(err.response?.data?.msg || err.response?.data?.message || 'Credenciales inválidas o error de conexión')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>🔐 Gestión de Matrículas</h1>
        <p className="subtitle">Bienvenido, por favor inicia sesión</p>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email:</label>
            <input
              type="email"
              placeholder="correo@ejemplo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </div>

          <div className="form-group">
            <label>Contraseña:</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" disabled={loading}>
            {loading ? (
              <span className="loader-text">Verificando...</span>
            ) : (
              'Iniciar Sesión'
            )}
          </button>
        </form>
      </div>

      <style>{`
        .login-container {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          padding: 20px;
        }

        .login-box {
          background: white;
          padding: 40px;
          border-radius: 12px;
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
          width: 100%;
          max-width: 400px;
        }

        .login-box h1 {
          text-align: center;
          margin-bottom: 10px;
          color: #2d3748;
          font-size: 24px;
        }

        .subtitle {
          text-align: center;
          color: #718096;
          margin-bottom: 30px;
          font-size: 14px;
        }

        .form-group {
          margin-bottom: 20px;
        }

        .form-group label {
          display: block;
          margin-bottom: 8px;
          color: #4a5568;
          font-weight: 600;
          font-size: 14px;
        }

        .form-group input {
          width: 100%;
          padding: 12px;
          border: 2px solid #e2e8f0;
          border-radius: 8px;
          font-size: 15px;
          transition: all 0.3s;
          box-sizing: border-box;
        }

        .form-group input:focus {
          outline: none;
          border-color: #667eea;
          box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.2);
        }

        .error-message {
          background-color: #fff5f5;
          color: #c53030;
          padding: 10px;
          border-radius: 6px;
          margin-bottom: 20px;
          font-size: 13px;
          text-align: center;
          border: 1px solid #feb2b2;
        }

        button {
          width: 100%;
          padding: 14px;
          background: #667eea;
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 16px;
          font-weight: 700;
          cursor: pointer;
          transition: transform 0.1s, background 0.3s;
        }

        button:hover:not(:disabled) {
          background: #5a67d8;
          transform: translateY(-1px);
        }

        button:active:not(:disabled) {
          transform: translateY(0);
        }

        button:disabled {
          background: #a0aec0;
          cursor: not-allowed;
        }

        .loader-text {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }
      `}</style>
    </div>
  )
}