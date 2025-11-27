import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom'
// Corrigiendo importaciones asumiendo la extensión .jsx para evitar errores de resolución
import NavigationBar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import WhatsAppButton from './components/WhatsAppButton.jsx' 
import CustomCursor from './components/CustomCursor.jsx'

// Importaciones de Páginas con extensión .jsx (Asegúrate de que estas existan o ajústalas si los nombres no coinciden)
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Nosotros from './pages/Nosotros.jsx' 
import Reparacion from './pages/Reparacion.jsx'
import MiCuenta from './pages/MiCuenta.jsx'
import Creditos from './pages/Creditos.jsx' 
import Inversiones from './pages/Inversiones.jsx' 
import Resenas from './pages/Resenas.jsx'
import Requisitos from './pages/Requisitos.jsx'
import RequisitosCredito from './pages/RequisitosCredito.jsx' 
import Contacto from './pages/Contacto.jsx'
// AGREGANDO IMPORTACIÓN DE PERFIL
import Perfil from './pages/Perfil.jsx' // <--- NUEVA IMPORTACIÓN

// Componente ProtectedRoute para rutas que requieren autenticación
const ProtectedRoute = ({ element: Component }) => {
  const token = localStorage.getItem('token');
  const usuario = JSON.parse(localStorage.getItem('usuario'));

  return token 
    ? <Component usuario={usuario} /> 
    : <Navigate to="/login" replace />;
}


// Componente Layout que envuelve todas las páginas con elementos comunes
const Layout = ({ isLoggedIn, onLogout }) => (
  <div className="app-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
    <CustomCursor />
    <NavigationBar isLoggedIn={isLoggedIn} onLogout={onLogout} />
    {/* Outlet renderiza el componente de la ruta actual anidada */}
    <main style={{ flexGrow: 1 }}> 
        <Outlet />
    </main>
    <WhatsAppButton />
    <Footer />
  </div>
)


function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  // 1. Manejo de sesión al cargar la aplicación:
  // Revisa el token al inicio para establecer el estado de autenticación.
  useEffect(() => {
    const token = localStorage.getItem('token') 
    // Si el token existe, el usuario está logueado
    if (token) {
      setIsLoggedIn(true)
    }
  }, [])

  // 2. Manejador de Logout: 
  // Elimina el token y la información del usuario de localStorage y actualiza el estado.
  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('usuario')
    setIsLoggedIn(false)
  }

  // 3. Estructura de la Aplicación con Router y Rutas
  return (
    <Router>
      <Routes>
        {/* Todas las rutas anidadas usarán el componente Layout, asegurando Navbar y Footer */}
        <Route element={<Layout isLoggedIn={isLoggedIn} onLogout={handleLogout} />}>
        
          {/* Rutas públicas o de acceso general */}
          <Route path="/" element={<Home />} />
          <Route path="/nosotros" element={<Nosotros />} /> 
          <Route path="/reparacion" element={<Reparacion />} />
          <Route path="/creditos" element={<Creditos />} /> 
          <Route path="/inversiones" element={<Inversiones />} /> 
          <Route path="/resenas" element={<Resenas />} />
          <Route path="/Requisitos" element={<Requisitos />} /> 
          <Route path="/RequisitosCredito" element={<RequisitosCredito />} /> 
          <Route path="/contacto" element={<Contacto />} />

          {/* Ruta de Login: 
            - Si isLoggedIn es true, redirige a /dashboard (solucionando el problema de sesión).
            - Si isLoggedIn es false, muestra el componente Login, pasándole la función 
              para actualizar el estado global (setIsLoggedIn) en caso de éxito.
          */}
          <Route 
            path="/login" 
            element={isLoggedIn ? <Navigate to="/dashboard" replace /> : <Login onLogin={() => setIsLoggedIn(true)} />} 
          /> 
          
          {/* La ruta de registro puede usar el mismo callback de éxito si también autentica */}
          <Route path="/registro" element={<Register onRegister={() => setIsLoggedIn(true)} />} />
          
          {/* Rutas Protegidas (Solo accesibles si isLoggedIn es true, basado en el token) */}
          <Route path="/dashboard" element={<ProtectedRoute element={Dashboard} />} />
          <Route path="/mi-cuenta" element={<ProtectedRoute element={MiCuenta} />} />
          {/* RUTA DE PERFIL AGREGADA */}
          <Route path="/perfil" element={<ProtectedRoute element={Perfil} />} /> {/* <--- NUEVA RUTA */}
          
          {/* Opcional: Ruta de Fallback para 404 */}
          <Route path="*" element={<Navigate to="/" replace />} />

        </Route>
      </Routes>
    </Router>
  )
}

export default App