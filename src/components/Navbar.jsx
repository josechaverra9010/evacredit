// fileName: Navbar.jsx
import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { 
  Smartphone, Wrench, Shield, Package, ShoppingCart,
  Star, HelpCircle, MessageSquare, Phone, Menu, X,
  User, LogOut, LayoutDashboard, ChevronDown, ChevronUp
} from 'lucide-react'

// NO se necesita importación. Usaremos la ruta directa desde la carpeta 'public'.
const LOGO_PATH = '/logo.jpg' 

function NavigationBar({ isLoggedIn, onLogout }) {
  const [usuario, setUsuario] = useState(null)
  const [menuAbierto, setMenuAbierto] = useState(false)
  const [solucionesAbierto, setSolucionesAbierto] = useState(false)
  const [creditosAbierto, setCreditosAbierto] = useState(false)
  const [inversionesAbierto, setInversionesAbierto] = useState(false)
  const [usuarioMenuAbierto, setUsuarioMenuAbierto] = useState(false)

  useEffect(() => {
    // Cargar datos del usuario desde localStorage
    const usuarioGuardado = localStorage.getItem('usuario')
    if (usuarioGuardado) {
      setUsuario(JSON.parse(usuarioGuardado))
    } else {
      setUsuario(null)
    }
  }, [isLoggedIn])

  // Función para obtener solo el primer nombre
  const getPrimerNombre = (nombreCompleto) => {
    if (!nombreCompleto) return ''
    return nombreCompleto.trim().split(' ')[0]
  }

  const handleLogout = () => {
    localStorage.removeItem('usuario')
    setUsuario(null)
    onLogout()
    setMenuAbierto(false)
  }

  const WalletIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/>
      <path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/>
      <path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/>
    </svg>
  )

  const closeMenus = () => {
    setMenuAbierto(false)
    setSolucionesAbierto(false)
    setCreditosAbierto(false)
    setInversionesAbierto(false)
    setUsuarioMenuAbierto(false)
  }
  
  return (
    <>
      <style>{`
        .nav-link {
          position: relative;
          transition: color 0.3s;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 2px;
          background: linear-gradient(to right, #facc15, #eab308);
          transition: width 0.3s ease;
        }
        .nav-link:not(.dropdown-toggle):hover::after {
          width: 100%;
        }
        .nav-link:hover {
          color: #facc15 !important;
        }
        
        .dropdown-menu {
          display: none;
        }
        .dropdown-open {
          display: block;
        }
        .submenu {
          display: none;
          position: absolute;
          left: 100%;
          top: 0;
          marginLeft: 8px;
          backgroundColor: #18181b;
          borderRadius: 8px;
          boxShadow: 0 10px 20px rgba(0, 0, 0, 0.5);
          minWidth: 200px;
          padding: 8px 0;
          zIndex: 70;
        }
        .submenu-open {
          display: block;
        }
        .btn-primary-nav {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .btn-primary-nav:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 30px rgba(234, 179, 8, 0.4);
        }
        .btn-primary-nav:active {
          transform: translateY(-1px);
        }
        
        @media (min-width: 768px) {
          .desktop-menu {
            display: flex !important;
          }
          .mobile-menu-button, .mobile-menu {
            display: none !important;
          }
        }
        @media (max-width: 767px) {
          .desktop-menu {
            display: none !important;
          }
          .mobile-menu-button {
            display: block !important;
          }
          .mobile-menu {
            display: block !important;
          }
        }
      `}</style>

      <header style={{
        backgroundColor: '#000',
        color: '#fff',
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
        position: 'sticky',
        top: 0,
        zIndex: 50
      }}>
        <div style={{
          maxWidth: '80rem',
          margin: '0 auto',
          padding: '1rem 2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          {/* Logo */}
          <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{
                width: '44px',
                height: '44px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #fbbf24, #eab308)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: '12px',
                boxShadow: '0 4px 12px rgba(234, 179, 8, 0.4)',
                overflow: 'hidden' 
              }}>
                <img 
                  src={LOGO_PATH} 
                  alt="Ebacredit Logo" 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                />
              </div>
              <h1 style={{
                fontSize: '26px',
                fontWeight: '800',
                letterSpacing: '-0.5px',
                margin: 0
              }}>
                <span style={{ color: '#facc15' }}>Eba</span>credit
              </h1>
            </div>
          </Link>

          {/* Menú Desktop */}
          <nav className="desktop-menu" style={{
            display: 'flex',
            gap: '32px',
            alignItems: 'center'
          }}>
            
            <Link 
              to="/Nosotros" 
              className="nav-link" 
              style={{
                color: '#fff',
                textDecoration: 'none',
                cursor: 'pointer',
                fontWeight: '500',
                fontSize: '15px'
              }}
            >
              Nosotros
            </Link>
            
            {/* Menú Desplegable Soluciones */}
            <div 
              style={{ position: 'relative' }}
              onMouseEnter={() => setSolucionesAbierto(true)}
              onMouseLeave={() => setSolucionesAbierto(false)}
            >
              <button 
                className="nav-link dropdown-toggle" 
                style={{
                  color: solucionesAbierto ? '#facc15' : '#fff',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontWeight: '500',
                  fontSize: '15px',
                  padding: '10px 0'
                }}
              >
                Soluciones
              </button>

              <div 
                className={`dropdown-menu ${solucionesAbierto ? 'dropdown-open' : ''}`}
                style={{
                  position: 'absolute',
                  top: '100%',
                  left: 0,
                  marginTop: '8px',
                  backgroundColor: '#18181b',
                  borderRadius: '8px',
                  boxShadow: '0 10px 20px rgba(0, 0, 0, 0.5)',
                  minWidth: '180px',
                  padding: '8px 0',
                  zIndex: 60
                }}
              >
                {/* Créditos con submenu */}
                <div 
                  onMouseEnter={() => setCreditosAbierto(true)}
                  onMouseLeave={() => setCreditosAbierto(false)}
                  style={{ position: 'relative' }}
                >
                  <Link 
                    to="/creditos" 
                    onClick={() => {
                      setSolucionesAbierto(false)
                      setCreditosAbierto(false)
                    }}
                    className="nav-link" 
                    style={{
                      display: 'block',
                      color: '#fff',
                      padding: '10px 16px',
                      textDecoration: 'none',
                      fontWeight: '500',
                      fontSize: '14px',
                      width: '100%',
                      boxSizing: 'border-box'
                    }}
                  >
                    Créditos
                  </Link>
                  
                  <div 
                    className={`submenu ${creditosAbierto ? 'submenu-open' : ''}`}
                    style={{
                      display: creditosAbierto ? 'block' : 'none',
                      position: 'absolute',
                      left: '100%',
                      top: 0,
                      marginLeft: '8px',
                      backgroundColor: '#18181b',
                      borderRadius: '8px',
                      boxShadow: '0 10px 20px rgba(0, 0, 0, 0.5)',
                      minWidth: '200px',
                      padding: '8px 0',
                      zIndex: 70
                    }}
                  >
                    <Link 
                      to="/RequisitosCredito" 
                      onClick={() => {
                        setSolucionesAbierto(false)
                        setCreditosAbierto(false)
                      }}
                      className="nav-link" 
                      style={{
                        display: 'block',
                        color: '#fff',
                        padding: '10px 16px',
                        textDecoration: 'none',
                        fontWeight: '400',
                        fontSize: '14px',
                        width: '100%',
                        boxSizing: 'border-box'
                      }}
                    >
                      Requisitos de Crédito
                    </Link>
                  </div>
                </div>
                
                {/* Inversiones con submenu */}
                <div 
                  onMouseEnter={() => setInversionesAbierto(true)}
                  onMouseLeave={() => setInversionesAbierto(false)}
                  style={{ position: 'relative' }}
                >
                  <Link 
                    to="/inversiones" 
                    onClick={() => {
                      setSolucionesAbierto(false)
                      setInversionesAbierto(false)
                    }}
                    className="nav-link" 
                    style={{
                      display: 'block',
                      color: '#fff',
                      padding: '10px 16px',
                      textDecoration: 'none',
                      fontWeight: '500',
                      fontSize: '14px',
                      width: '100%',
                      boxSizing: 'border-box'
                    }}
                  >
                    Inversiones
                  </Link>
                  
                  <div 
                    className={`submenu ${inversionesAbierto ? 'submenu-open' : ''}`}
                    style={{
                      display: inversionesAbierto ? 'block' : 'none',
                      position: 'absolute',
                      left: '100%',
                      top: 0,
                      marginLeft: '8px',
                      backgroundColor: '#18181b',
                      borderRadius: '8px',
                      boxShadow: '0 10px 20px rgba(0, 0, 0, 0.5)',
                      minWidth: '200px',
                      padding: '8px 0',
                      zIndex: 70
                    }}
                  >
                    <Link 
                      to="/requisitos" 
                      onClick={() => {
                        setSolucionesAbierto(false)
                        setInversionesAbierto(false)
                      }}
                      className="nav-link" 
                      style={{
                        display: 'block',
                        color: '#fff',
                        padding: '10px 16px',
                        textDecoration: 'none',
                        fontWeight: '400',
                        fontSize: '14px',
                        width: '100%',
                        boxSizing: 'border-box'
                      }}
                    >
                      Requisitos de Inversión
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            
            <Link 
              to="/contacto" 
              className="nav-link" 
              style={{
                color: '#fff',
                textDecoration: 'none',
                cursor: 'pointer',
                fontWeight: '500',
                fontSize: '15px'
              }}
            >
              Contacto
            </Link>
          </nav>

          {/* Acciones de Usuario - Desktop */}
          <div className="desktop-menu" style={{
            display: 'flex',
            gap: '12px',
            alignItems: 'center'
          }}>
            {isLoggedIn && usuario ? (
              <>
                <div 
                  style={{ position: 'relative' }}
                  onMouseEnter={() => setUsuarioMenuAbierto(true)}
                  onMouseLeave={() => setUsuarioMenuAbierto(false)}
                >
                  <button
                    className="nav-link"
                    style={{
                      color: usuarioMenuAbierto ? '#facc15' : '#fff',
                      textDecoration: 'none',
                      fontWeight: '500',
                      fontSize: '15px',
                      padding: '8px 16px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer'
                    }}
                  >
                    <User size={18} />
                    {getPrimerNombre(usuario.nombre)}
                  </button>
                  
                  <div 
                    className={`dropdown-menu ${usuarioMenuAbierto ? 'dropdown-open' : ''}`}
                    style={{
                      position: 'absolute',
                      top: '100%',
                      right: 0,
                      marginTop: '8px',
                      backgroundColor: '#18181b',
                      borderRadius: '8px',
                      boxShadow: '0 10px 20px rgba(0, 0, 0, 0.5)',
                      minWidth: '160px',
                      padding: '8px 0',
                      zIndex: 60
                    }}
                  >
                    <Link 
                      to="/dashboard" 
                      onClick={() => setUsuarioMenuAbierto(false)}
                      className="nav-link" 
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        color: '#fff',
                        padding: '10px 16px',
                        textDecoration: 'none',
                        fontWeight: '500',
                        fontSize: '14px',
                        width: '100%',
                        boxSizing: 'border-box'
                      }}
                    >
                      <LayoutDashboard size={16} /> Panel
                    </Link>
                    
                    <Link 
                      to="/perfil" 
                      onClick={() => setUsuarioMenuAbierto(false)}
                      className="nav-link" 
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        color: '#fff',
                        padding: '10px 16px',
                        textDecoration: 'none',
                        fontWeight: '500',
                        fontSize: '14px',
                        width: '100%',
                        boxSizing: 'border-box'
                      }}
                    >
                      <User size={16} /> Perfil
                    </Link>
                  </div>
                </div>
                
                <button
                  onClick={handleLogout} 
                  style={{
                    color: '#fff',
                    background: 'rgba(255, 255, 255, 0.1)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    padding: '8px 16px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: '500',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(239, 68, 68, 0.2)'
                    e.currentTarget.style.borderColor = 'rgba(239, 68, 68, 0.5)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)'
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)'
                  }}
                >
                  <LogOut size={16} />
                  Salir
                </button>
              </>
            ) : (
              <>
                <Link to="/login">
                  <button
                    style={{
                      color: '#fff',
                      padding: '10px 24px',
                      borderRadius: '10px',
                      fontWeight: '600',
                      border: '2px solid rgba(255, 255, 255, 0.2)',
                      background: 'transparent',
                      cursor: 'pointer',
                      fontSize: '15px',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = '#facc15'
                      e.currentTarget.style.color = '#facc15'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)'
                      e.currentTarget.style.color = '#fff'
                    }}
                  >
                    Ingresar
                  </button>
                </Link>
                <Link to="/registro">
                  <button
                    className="btn-primary-nav"
                    style={{
                      color: '#000',
                      padding: '10px 28px',
                      borderRadius: '10px',
                      fontWeight: '700',
                      border: 'none',
                      background: 'linear-gradient(135deg, #fbbf24, #eab308)',
                      cursor: 'pointer',
                      fontSize: '15px',
                      boxShadow: '0 4px 12px rgba(234, 179, 8, 0.4)'
                    }}
                  >
                    Registrarse
                  </button>
                </Link>
              </>
            )}
          </div>

          {/* Botón Menú Mobile */}
          <button
            onClick={() => setMenuAbierto(!menuAbierto)}
            className="mobile-menu-button"
            style={{
              display: 'none',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '0.5rem',
              color: '#fff'
            }}
          >
            {menuAbierto ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Menú Mobile */}
        {menuAbierto && (
          <div
            className="mobile-menu"
            style={{
              display: 'none',
              backgroundColor: '#000',
              borderTop: '1px solid #27272a',
              padding: '1rem 2rem'
            }}
          >
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.5rem'
            }}>
              <Link
                to="/"
                onClick={closeMenus}
                style={{
                  color: '#fff',
                  textDecoration: 'none',
                  padding: '12px 16px',
                  borderRadius: '8px',
                  fontWeight: '500',
                  transition: 'background 0.3s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(251, 191, 36, 0.1)'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
              >
                Inicio
              </Link>
              
              <Link
                to="/Nosotros"
                onClick={closeMenus}
                style={{
                  color: '#fff',
                  textDecoration: 'none',
                  padding: '12px 16px',
                  borderRadius: '8px',
                  fontWeight: '500',
                  transition: 'background 0.3s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(251, 191, 36, 0.1)'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
              >
                Nosotros
              </Link>

              {/* Soluciones - Mobile */}
              <button 
                onClick={() => setSolucionesAbierto(!solucionesAbierto)}
                style={{
                  color: '#fff',
                  background: 'none',
                  border: 'none',
                  padding: '12px 16px',
                  borderRadius: '8px',
                  fontWeight: '500',
                  textAlign: 'left',
                  cursor: 'pointer',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  transition: 'background 0.3s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(251, 191, 36, 0.1)'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
              >
                Soluciones
              </button>

              {solucionesAbierto && (
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  paddingLeft: '1rem',
                  borderLeft: '2px solid #27272a'
                }}>
                  {/* Créditos con submenu mobile */}
                  <div>
                    <button 
                      onClick={() => setCreditosAbierto(!creditosAbierto)}
                      style={{
                        color: '#fff',
                        background: 'none',
                        border: 'none',
                        textDecoration: 'none',
                        padding: '8px 16px',
                        borderRadius: '8px',
                        fontWeight: '500',
                        textAlign: 'left',
                        cursor: 'pointer',
                        width: '100%'
                      }}
                    >
                      Créditos
                    </button>
                    
                    {creditosAbierto && (
                      <div style={{
                        paddingLeft: '1rem',
                        borderLeft: '2px solid #27272a',
                        marginLeft: '16px'
                      }}>
                        <Link 
                          to="/creditos" 
                          onClick={closeMenus}
                          style={{
                            color: '#fff',
                            textDecoration: 'none',
                            padding: '8px 16px',
                            fontWeight: '500',
                            fontSize: '14px',
                            display: 'block'
                          }}
                        >
                          Ver Créditos
                        </Link>
                        <Link 
                          to="/RequisitosCredito" 
                          onClick={closeMenus}
                          style={{
                            color: '#a1a1aa',
                            textDecoration: 'none',
                            padding: '4px 16px 8px 16px',
                            fontWeight: '400',
                            fontSize: '14px',
                            display: 'block'
                          }}
                        >
                          Requisitos
                        </Link>
                      </div>
                    )}
                  </div>

                  {/* Inversiones con submenu mobile */}
                  <div>
                    <button 
                      onClick={() => setInversionesAbierto(!inversionesAbierto)}
                      style={{
                        color: '#fff',
                        background: 'none',
                        border: 'none',
                        textDecoration: 'none',
                        padding: '8px 16px',
                        borderRadius: '8px',
                        fontWeight: '500',
                        textAlign: 'left',
                        cursor: 'pointer',
                        width: '100%'
                      }}
                    >
                      Inversiones
                    </button>
                    
                    {inversionesAbierto && (
                      <div style={{
                        paddingLeft: '1rem',
                        borderLeft: '2px solid #27272a',
                        marginLeft: '16px'
                      }}>
                        <Link 
                          to="/inversiones" 
                          onClick={closeMenus}
                          style={{
                            color: '#fff',
                            textDecoration: 'none',
                            padding: '8px 16px',
                            fontWeight: '500',
                            fontSize: '14px',
                            display: 'block'
                          }}
                        >
                          Ver Inversiones
                        </Link>
                        <Link 
                          to="/requisitos" 
                          onClick={closeMenus}
                          style={{
                            color: '#a1a1aa',
                            textDecoration: 'none',
                            padding: '4px 16px 8px 16px',
                            fontWeight: '400',
                            fontSize: '14px',
                            display: 'block'
                          }}
                        >
                          Requisitos
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              )}
              
              <Link 
                to="/contacto" 
                onClick={closeMenus}
                style={{
                  color: '#fff',
                  textDecoration: 'none',
                  padding: '12px 16px',
                  borderRadius: '8px',
                  fontWeight: '500',
                  transition: 'background 0.3s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(251, 191, 36, 0.1)'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
              >
                Contacto
              </Link>
              
              <div style={{
                height: '1px',
                background: '#27272a',
                margin: '0.5rem 0'
              }}></div>

              {isLoggedIn && usuario ? (
                <>
                  <button 
                    onClick={() => setUsuarioMenuAbierto(!usuarioMenuAbierto)}
                    style={{
                      color: '#fff',
                      background: 'none',
                      border: 'none',
                      padding: '12px 16px',
                      borderRadius: '8px',
                      fontWeight: '500',
                      textAlign: 'left',
                      cursor: 'pointer',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      transition: 'background 0.3s',
                      width: '100%'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(251, 191, 36, 0.1)'}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <User size={18}/> {getPrimerNombre(usuario.nombre)}
                    </div>
                  </button>
                  
                  {usuarioMenuAbierto && (
                    <div style={{
                      display: 'flex',
                      flexDirection: 'column',
                      paddingLeft: '1rem',
                      borderLeft: '2px solid #27272a'
                    }}>
                      <Link
                        to="/dashboard"
                        onClick={closeMenus}
                        style={{
                          color: '#fff',
                          textDecoration: 'none',
                          padding: '8px 16px',
                          borderRadius: '8px',
                          fontWeight: '500',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px'
                        }}
                      >
                        <LayoutDashboard size={16}/> Panel
                      </Link>
                      
                      <Link
                        to="/perfil"
                        onClick={closeMenus}
                        style={{
                          color: '#fff',
                          textDecoration: 'none',
                          padding: '8px 16px',
                          borderRadius: '8px',
                          fontWeight: '500',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px'
                        }}
                      >
                        <User size={16}/> Perfil
                      </Link>
                    </div>
                  )}
                  
                  <button
                    onClick={handleLogout} 
                    style={{
                      color: '#e74c3c',
                      background: 'none',
                      border: 'none',
                      padding: '12px 16px',
                      borderRadius: '8px',
                      fontWeight: '500',
                      textAlign: 'left',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      marginTop: '8px'
                    }}
                  >
                    <LogOut size={18} /> Cerrar Sesión
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={closeMenus}
                  >
                    <button
                      style={{
                        color: '#fff',
                        padding: '12px 24px',
                        borderRadius: '10px',
                        fontWeight: '600',
                        border: '2px solid rgba(255, 255, 255, 0.2)',
                        background: 'transparent',
                        cursor: 'pointer',
                        fontSize: '15px',
                        width: '100%',
                        marginBottom: '8px'
                      }}
                    >
                      Ingresar
                    </button>
                  </Link>
                  <Link
                    to="/registro"
                    onClick={closeMenus}
                  >
                    <button
                      style={{
                        color: '#000',
                        padding: '12px 24px',
                        borderRadius: '10px',
                        fontWeight: '700',
                        border: 'none',
                        background: 'linear-gradient(135deg, #fbbf24, #eab308)',
                        cursor: 'pointer',
                        fontSize: '15px',
                        width: '100%'
                      }}
                    >
                      Registrarse
                    </button>
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </header>
    </>
  )
}

export default NavigationBar