import { Link } from 'react-router-dom'
import { 
  Smartphone, Mail, Phone, MapPin, 
  Facebook, Instagram, MessageCircle
} from 'lucide-react'

// NO se necesita importación. Usaremos la ruta directa desde la carpeta 'public'.
const LOGO_PATH = '/logo.jpg'

function Footer() {
  return (
    <footer style={{
      backgroundColor: '#000',
      color: '#fff',
      padding: '40px 24px',
      borderTop: '1px solid #27272a'
    }}>
      <div style={{
        maxWidth: '80rem',
        margin: '0 auto'
      }}>
        {/* Contenido Principal del Footer */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '40px',
          marginBottom: '40px'
        }}>
          {/* Columna 1: Logo e Información */}
          <div>
            <Link to="/" style={{ textDecoration: 'none' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                marginBottom: '20px'
              }}>
                {/* CAMBIO: Se utiliza la ruta absoluta LOGO_PATH = '/logo.jpg' */}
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
                {/* CORRECCIÓN: Se estandariza el nombre a Ebacredit */}
                <span style={{
                  fontSize: '26px',
                  fontWeight: '800',
                  color: '#fff',
                  letterSpacing: '-0.5px'
                }}>
                  {/* CAMBIO: Se aplica color dorado a las primeras 3 letras */}
                  <span style={{ color: '#facc15' }}>Eba</span>credit
                </span>
              </div>
            </Link>
            
            <p style={{
              color: '#9ca3af',
              lineHeight: '1.6',
              marginBottom: '20px',
              fontSize: '15px'
            }}>
              Tu centro de confianza para reparación de celulares y accesorios 
              tecnológicos en Quibdó, Chocó.
            </p>

            {/* Redes Sociales */}
            <div>
              <h6 style={{
                fontSize: '14px',
                fontWeight: '700',
                color: '#fff',
                marginBottom: '16px',
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}>
                Síguenos
              </h6>
              <div style={{ display: 'flex', gap: '12px' }}>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    width: '40px',
                    height: '40px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'rgba(255,255,255,0.1)',
                    borderRadius: '10px',
                    transition: 'all 0.3s ease',
                    border: '1px solid rgba(255,255,255,0.1)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = '#1877F2'
                    e.currentTarget.style.transform = 'translateY(-3px)'
                    e.currentTarget.style.boxShadow = '0 6px 12px rgba(24, 119, 242, 0.4)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.1)'
                    e.currentTarget.style.transform = 'translateY(0)'
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                >
                  <Facebook size={18} color="white" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    width: '40px',
                    height: '40px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'rgba(255,255,255,0.1)',
                    borderRadius: '10px',
                    transition: 'all 0.3s ease',
                    border: '1px solid rgba(255,255,255,0.1)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = '#E4405F'
                    e.currentTarget.style.transform = 'translateY(-3px)'
                    e.currentTarget.style.boxShadow = '0 6px 12px rgba(228, 64, 95, 0.4)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.1)'
                    e.currentTarget.style.transform = 'translateY(0)'
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                >
                  <Instagram size={18} color="white" />
                </a>
                <a
                  href="https://wa.me/573001234567"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    width: '40px',
                    height: '40px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'rgba(255,255,255,0.1)',
                    borderRadius: '10px',
                    transition: 'all 0.3s ease',
                    border: '1px solid rgba(255,255,255,0.1)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = '#25D366'
                    e.currentTarget.style.transform = 'translateY(-3px)'
                    e.currentTarget.style.boxShadow = '0 6px 12px rgba(37, 211, 102, 0.4)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.1)'
                    e.currentTarget.style.transform = 'translateY(0)'
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                >
                  <MessageCircle size={18} color="white" />
                </a>
              </div>
            </div>
          </div>

          {/* Columna 2: Enlaces Rápidos */}
          <div>
            <h6 style={{
              fontSize: '14px',
              fontWeight: '700',
              color: '#fff',
              marginBottom: '16px',
              textTransform: 'uppercase',
              letterSpacing: '0.5px'
            }}>
              Enlaces Rápidos
            </h6>
            <ul style={{
              listStyle: 'none',
              padding: 0,
              margin: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: '8px'
            }}>
              {[
                { to: '/reparacion', texto: 'Reparación' },
                { to: '/tienda', texto: 'Tienda Virtual' },
                { to: '/garantias', texto: 'Garantías' },
                { to: '/seguimiento', texto: 'Seguimiento' },
                { to: '/nosotros', texto: 'Acerca de' }
              ].map((item, index) => (
                <li key={index}>
                  <Link
                    to={item.to}
                    style={{
                      color: '#9ca3af',
                      textDecoration: 'none',
                      fontSize: '15px',
                      transition: 'color 0.3s ease',
                      display: 'block',
                      padding: '4px 0'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.color = '#facc15'}
                    onMouseLeave={(e) => e.currentTarget.style.color = '#9ca3af'}
                  >
                    {item.texto}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna 3: Soporte */}
          <div>
            <h6 style={{
              fontSize: '14px',
              fontWeight: '700',
              color: '#fff',
              marginBottom: '16px',
              textTransform: 'uppercase',
              letterSpacing: '0.5px'
            }}>
              Soporte
            </h6>
            <ul style={{
              listStyle: 'none',
              padding: 0,
              margin: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: '8px'
            }}>
              {[
                { to: '/faq', texto: 'Preguntas Frecuentes' },
                { to: '/ayuda', texto: 'Centro de Ayuda' },
                { to: '/contacto', texto: 'Contacto' },
                { to: '/privacidad', texto: 'Privacidad' },
                { to: '/terminos', texto: 'Términos y Condiciones' }
              ].map((item, index) => (
                <li key={index}>
                  <Link
                    to={item.to}
                    style={{
                      color: '#9ca3af',
                      textDecoration: 'none',
                      fontSize: '15px',
                      transition: 'color 0.3s ease',
                      display: 'block',
                      padding: '4px 0'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.color = '#facc15'}
                    onMouseLeave={(e) => e.currentTarget.style.color = '#9ca3af'}
                  >
                    {item.texto}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna 4: Contacto */}
          <div>
            <h6 style={{
              fontSize: '14px',
              fontWeight: '700',
              color: '#fff',
              marginBottom: '16px',
              textTransform: 'uppercase',
              letterSpacing: '0.5px'
            }}>
              Contáctanos
            </h6>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '16px'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '12px'
              }}>
                <MapPin size={18} color="#facc15" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <p style={{
                    margin: 0,
                    fontSize: '15px',
                    color: '#9ca3af',
                    lineHeight: '1.5'
                  }}>
                    Calle 25 #5-42<br />
                    Quibdó, Chocó
                  </p>
                </div>
              </div>

              <div style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '12px'
              }}>
                <Phone size={18} color="#facc15" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <a 
                    href="tel:+573001234567" 
                    style={{
                      margin: 0,
                      fontSize: '15px',
                      color: '#9ca3af',
                      textDecoration: 'none',
                      transition: 'color 0.3s ease'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.color = '#facc15'}
                    onMouseLeave={(e) => e.currentTarget.style.color = '#9ca3af'}
                  >
                    +57 300 123 4567
                  </a>
                </div>
              </div>

              <div style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '12px'
              }}>
                <Mail size={18} color="#facc15" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  {/* CORRECCIÓN: Se estandariza el nombre a Ebacredit */}
                  <a 
                    href="mailto:info@Ebacredit.com" 
                    style={{
                      margin: 0,
                      fontSize: '15px',
                      color: '#9ca3af',
                      textDecoration: 'none',
                      transition: 'color 0.3s ease',
                      wordBreak: 'break-all'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.color = '#facc15'}
                    onMouseLeave={(e) => e.currentTarget.style.color = '#9ca3af'}
                  >
                    info@Ebacredit.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Separador */}
        <div style={{
          height: '1px',
          background: '#27272a',
          marginBottom: '24px'
        }}></div>

        {/* Copyright */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          textAlign: 'center'
        }}>
          {/* CORRECCIÓN: Se estandariza el nombre a Ebacredit */}
          <p style={{
            color: '#9ca3af',
            fontSize: '15px',
            margin: 0
          }}>
            © 2025 Ebacredit. Todos los derechos reservados.
          </p>
          <p style={{
            color: '#6b7280',
            fontSize: '14px',
            margin: 0
          }}>
            Desarrollado por <strong style={{ color: '#9ca3af' }}>Ebano company</strong>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer