import { useState } from 'react'
import { Container, Row, Col, Card, Form, Button, ProgressBar, Badge } from 'react-bootstrap'
import { 
  Star, 
  MessageSquare, 
  ThumbsUp, 
  CheckCircle, 
  Filter, 
  Edit3,
  TrendingUp,
  Award,
  Calendar,
  Package,
  Wrench,
  ShoppingBag
} from 'lucide-react'

function Resenas() {
  const [filtroEstrellas, setFiltroEstrellas] = useState('todas')
  
  const [resenas] = useState([
    {
      id: 1,
      nombre: 'María González',
      fecha: '18/01/2025',
      estrellas: 5,
      servicio: 'Cambio de pantalla - iPhone 13',
      comentario: 'Excelente servicio, muy rápido y profesional. Mi celular quedó como nuevo. El técnico fue muy amable y me explicó todo el proceso. Totalmente recomendado.',
      verificado: true,
      respuesta: 'Gracias María por tu confianza. Nos alegra mucho que hayas quedado satisfecha con nuestro servicio. ¡Esperamos verte pronto!'
    },
    {
      id: 2,
      nombre: 'Carlos Ramírez',
      fecha: '15/01/2025',
      estrellas: 5,
      servicio: 'Compra: Auriculares Bluetooth',
      comentario: 'Los auriculares llegaron súper rápido y en perfectas condiciones. La calidad de sonido es increíble. El precio fue muy competitivo comparado con otras tiendas.',
      verificado: true,
      respuesta: 'Gracias Carlos! Nos encanta saber que disfrutas de tu compra. Esperamos seguir cumpliendo tus expectativas.'
    },
    {
      id: 3,
      nombre: 'Ana López',
      fecha: '12/01/2025',
      estrellas: 4,
      servicio: 'Cambio de batería - Samsung Galaxy S21',
      comentario: 'Buen servicio en general. La batería nueva funciona perfecto. Solo sugeriría mejorar los tiempos de espera en temporada alta.',
      verificado: true,
      respuesta: 'Agradecemos tu feedback Ana. Estamos trabajando para optimizar nuestros tiempos de atención. ¡Gracias por elegirnos!'
    },
    {
      id: 4,
      nombre: 'Pedro Martínez',
      fecha: '10/01/2025',
      estrellas: 5,
      servicio: 'Compra: Cargador rápido + Cable',
      comentario: 'Producto original y de calidad. La atención al cliente fue excelente, me asesoraron muy bien sobre qué cargador comprar para mi celular.',
      verificado: true,
      respuesta: null
    },
    {
      id: 5,
      nombre: 'Laura Sánchez',
      fecha: '08/01/2025',
      estrellas: 5,
      servicio: 'Reparación por daño de agua - iPhone 12',
      comentario: 'Pensé que mi celular estaba perdido después de caer al agua, pero lograron recuperarlo! El servicio fue transparente y honesto. Mil gracias!',
      verificado: true,
      respuesta: 'Laura, nos alegra enormemente haber podido salvar tu equipo. Gracias por confiar en nosotros en un momento tan crítico!'
    },
    {
      id: 6,
      nombre: 'Roberto Torres',
      fecha: '05/01/2025',
      estrellas: 4,
      servicio: 'Compra: Funda + Protector de pantalla',
      comentario: 'Buenos productos, bien empaquetados. La funda es resistente y el protector se instaló fácilmente. Precio justo.',
      verificado: true,
      respuesta: null
    },
    {
      id: 7,
      nombre: 'Diana Vargas',
      fecha: '03/01/2025',
      estrellas: 5,
      servicio: 'Cambio de puerto de carga - Xiaomi',
      comentario: 'Reparación rápida y efectiva. En menos de 2 horas mi celular estaba listo. El técnico fue muy profesional y el precio accesible.',
      verificado: true,
      respuesta: 'Diana, tu satisfacción es nuestra prioridad. Gracias por tu preferencia!'
    },
    {
      id: 8,
      nombre: 'Miguel Ángel',
      fecha: '28/12/2024',
      estrellas: 5,
      servicio: 'Compra: Power Bank 20000mAh',
      comentario: 'Excelente compra! El power bank carga super rápido y tiene muy buena capacidad. Perfecto para viajes largos.',
      verificado: true,
      respuesta: null
    }
  ])

  const estadisticas = {
    promedioGeneral: 4.8,
    totalResenas: 127,
    distribucion: {
      5: 89,
      4: 28,
      3: 7,
      2: 2,
      1: 1
    }
  }

  const resenasFiltradas = filtroEstrellas === 'todas' 
    ? resenas 
    : resenas.filter(r => r.estrellas === parseInt(filtroEstrellas))

  const calcularPorcentaje = (cantidad) => {
    return (cantidad / estadisticas.totalResenas) * 100
  }

  const renderEstrellas = (cantidad) => {
    return Array(cantidad).fill(0).map((_, i) => (
      <Star key={i} size={18} fill="#fbbf24" color="#fbbf24" style={{ display: 'inline' }} />
    ))
  }

  return (
    <div style={{ background: '#f8f9fa', minHeight: '100vh', paddingBottom: '3rem' }}>
      {/* Banner */}
      <section style={{
        background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
        padding: '3rem 0',
        boxShadow: '0 4px 20px rgba(251, 191, 36, 0.3)'
      }}>
        <Container>
          <Row className="py-4">
            <Col md={8}>
              <h1 style={{
                fontSize: '2.5rem',
                fontWeight: '700',
                color: '#1a202c',
                marginBottom: '0.75rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem'
              }}>
                <Award size={40} color="#1a202c" />
                Reseñas de Clientes
              </h1>
              <p style={{
                fontSize: '1.125rem',
                color: '#78350f',
                marginBottom: 0
              }}>
                Lo que nuestros clientes dicen sobre nosotros
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      <Container style={{ marginTop: '2rem' }}>
        <Row>
          {/* Sidebar - Estadísticas */}
          <Col lg={4} className="mb-4">
            <Card style={{
              border: 'none',
              borderRadius: '16px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
              position: 'sticky',
              top: '2rem'
            }}>
              <Card.Body style={{ padding: '2rem' }}>
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                  <h1 style={{
                    fontSize: '4rem',
                    fontWeight: '700',
                    color: '#fbbf24',
                    marginBottom: '0.5rem'
                  }}>
                    {estadisticas.promedioGeneral}
                  </h1>
                  <div style={{ marginBottom: '0.75rem' }}>
                    {renderEstrellas(Math.round(estadisticas.promedioGeneral))}
                  </div>
                  <p style={{
                    color: '#718096',
                    marginBottom: 0,
                    fontSize: '0.9375rem'
                  }}>
                    Basado en {estadisticas.totalResenas} reseñas
                  </p>
                </div>

                <hr style={{ margin: '1.5rem 0', borderColor: '#e2e8f0' }} />

                <h6 style={{
                  fontSize: '1rem',
                  fontWeight: '700',
                  color: '#1a202c',
                  marginBottom: '1rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  <TrendingUp size={18} color="#4C8BF5" />
                  Distribución de Calificaciones
                </h6>
                
                {[5, 4, 3, 2, 1].map(estrella => (
                  <div key={estrella} style={{ marginBottom: '1rem' }}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      marginBottom: '0.5rem'
                    }}>
                      <span style={{
                        marginRight: '0.75rem',
                        fontSize: '0.875rem',
                        fontWeight: '600',
                        color: '#1a202c',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.25rem',
                        minWidth: '60px'
                      }}>
                        {estrella} <Star size={14} fill="#fbbf24" color="#fbbf24" />
                      </span>
                      <ProgressBar 
                        now={calcularPorcentaje(estadisticas.distribucion[estrella])} 
                        style={{
                          flex: 1,
                          height: '10px',
                          borderRadius: '50px',
                          background: '#e2e8f0'
                        }}
                      >
                        <div style={{
                          width: `${calcularPorcentaje(estadisticas.distribucion[estrella])}%`,
                          height: '100%',
                          borderRadius: '50px',
                          background: estrella >= 4 ? '#5FC88F' : estrella === 3 ? '#fbbf24' : '#FF5C7C'
                        }} />
                      </ProgressBar>
                      <span style={{
                        marginLeft: '0.75rem',
                        fontSize: '0.875rem',
                        color: '#718096',
                        fontWeight: '600',
                        minWidth: '30px',
                        textAlign: 'right'
                      }}>
                        {estadisticas.distribucion[estrella]}
                      </span>
                    </div>
                  </div>
                ))}

                <hr style={{ margin: '1.5rem 0', borderColor: '#e2e8f0' }} />

                <h6 style={{
                  fontSize: '1rem',
                  fontWeight: '700',
                  color: '#1a202c',
                  marginBottom: '1rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  <Filter size={18} color="#4C8BF5" />
                  Filtrar por Calificación
                </h6>
                <Form.Select 
                  value={filtroEstrellas}
                  onChange={(e) => setFiltroEstrellas(e.target.value)}
                  style={{
                    borderRadius: '12px',
                    border: '2px solid #e2e8f0',
                    padding: '0.75rem 1rem',
                    fontSize: '0.9375rem',
                    fontWeight: '500',
                    color: '#1a202c',
                    transition: 'all 0.3s ease'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#4C8BF5';
                    e.target.style.boxShadow = '0 0 0 3px rgba(76, 139, 245, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#e2e8f0';
                    e.target.style.boxShadow = 'none';
                  }}
                >
                  <option value="todas">Todas las reseñas</option>
                  <option value="5">5 estrellas</option>
                  <option value="4">4 estrellas</option>
                  <option value="3">3 estrellas</option>
                  <option value="2">2 estrellas</option>
                  <option value="1">1 estrella</option>
                </Form.Select>

                <Button style={{
                  width: '100%',
                  marginTop: '1.5rem',
                  background: 'linear-gradient(135deg, #4C8BF5 0%, #8b5cf6 100%)',
                  border: 'none',
                  borderRadius: '12px',
                  padding: '0.875rem 1.5rem',
                  fontWeight: '600',
                  fontSize: '1rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 4px 12px rgba(76, 139, 245, 0.3)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 6px 16px rgba(76, 139, 245, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(76, 139, 245, 0.3)';
                }}>
                  <Edit3 size={20} /> Escribir una Reseña
                </Button>
              </Card.Body>
            </Card>
          </Col>

          {/* Listado de Reseñas */}
          <Col lg={8}>
            <div style={{ marginBottom: '2rem' }}>
              <h4 style={{
                fontSize: '1.5rem',
                fontWeight: '700',
                color: '#1a202c',
                marginBottom: '0.5rem'
              }}>
                Todas las Reseñas ({resenasFiltradas.length})
              </h4>
              <p style={{
                color: '#718096',
                fontSize: '0.9375rem',
                marginBottom: 0,
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <CheckCircle size={16} color="#5FC88F" />
                Reseñas verificadas de clientes reales
              </p>
            </div>

            {resenasFiltradas.map(resena => {
              const servicioIcon = resena.servicio.toLowerCase().includes('compra') 
                ? ShoppingBag 
                : resena.servicio.toLowerCase().includes('cambio') || resena.servicio.toLowerCase().includes('reparación')
                ? Wrench
                : Package;
              const IconServicio = servicioIcon;

              return (
                <Card key={resena.id} style={{
                  border: 'none',
                  borderRadius: '16px',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                  marginBottom: '1.5rem',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.12)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)';
                }}>
                  <Card.Body style={{ padding: '2rem' }}>
                    <Row>
                      <Col md={2} className="text-center mb-3 mb-md-0">
                        <div style={{
                          width: '80px',
                          height: '80px',
                          background: 'linear-gradient(135deg, #4C8BF5 0%, #8b5cf6 100%)',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          margin: '0 auto',
                          boxShadow: '0 4px 12px rgba(76, 139, 245, 0.3)',
                          border: '3px solid white'
                        }}>
                          <span style={{
                            fontSize: '2rem',
                            fontWeight: '700',
                            color: 'white'
                          }}>
                            {resena.nombre.charAt(0)}
                          </span>
                        </div>
                      </Col>
                      <Col md={10}>
                        <div style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'start',
                          marginBottom: '1rem',
                          flexWrap: 'wrap',
                          gap: '0.75rem'
                        }}>
                          <div>
                            <h6 style={{
                              marginBottom: '0.5rem',
                              fontSize: '1.125rem',
                              fontWeight: '700',
                              color: '#1a202c',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '0.75rem',
                              flexWrap: 'wrap'
                            }}>
                              {resena.nombre}
                              {resena.verificado && (
                                <Badge style={{
                                  background: '#5FC88F',
                                  padding: '0.35rem 0.75rem',
                                  fontSize: '0.8125rem',
                                  fontWeight: '600',
                                  borderRadius: '50px',
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '0.35rem'
                                }}>
                                  <CheckCircle size={14} /> Verificado
                                </Badge>
                              )}
                            </h6>
                            <small style={{
                              color: '#718096',
                              fontSize: '0.875rem',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '0.5rem'
                            }}>
                              <Calendar size={14} />
                              {resena.fecha}
                            </small>
                          </div>
                          <div style={{
                            display: 'flex',
                            gap: '0.25rem'
                          }}>
                            {renderEstrellas(resena.estrellas)}
                          </div>
                        </div>
                        
                        <div style={{
                          background: '#f8f9fa',
                          padding: '0.75rem 1rem',
                          borderRadius: '12px',
                          marginBottom: '1rem',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.5rem'
                        }}>
                          <IconServicio size={16} color="#4C8BF5" />
                          <span style={{
                            fontSize: '0.875rem',
                            fontWeight: '600',
                            color: '#4C8BF5'
                          }}>
                            {resena.servicio}
                          </span>
                        </div>
                        
                        <p style={{
                          marginBottom: '1.5rem',
                          fontSize: '0.9375rem',
                          color: '#1a202c',
                          lineHeight: '1.6'
                        }}>
                          {resena.comentario}
                        </p>

                        {resena.respuesta && (
                          <div style={{
                            background: 'linear-gradient(135deg, #e0f2fe 0%, #dbeafe 100%)',
                            padding: '1.25rem',
                            borderRadius: '12px',
                            borderLeft: '4px solid #4C8BF5',
                            marginBottom: '1rem'
                          }}>
                            <div style={{
                              display: 'flex',
                              alignItems: 'start',
                              gap: '0.75rem'
                            }}>
                              <MessageSquare size={20} color="#4C8BF5" style={{ flexShrink: 0, marginTop: '2px' }} />
                              <div>
                                <strong style={{
                                  color: '#4C8BF5',
                                  fontSize: '0.9375rem',
                                  fontWeight: '700'
                                }}>
                                  Respuesta de MegaCell:
                                </strong>
                                <p style={{
                                  marginBottom: 0,
                                  marginTop: '0.5rem',
                                  fontSize: '0.9375rem',
                                  color: '#1a202c',
                                  lineHeight: '1.6'
                                }}>
                                  {resena.respuesta}
                                </p>
                              </div>
                            </div>
                          </div>
                        )}

                        <div style={{
                          display: 'flex',
                          gap: '1.5rem',
                          marginTop: '1rem'
                        }}>
                          <Button 
                            variant="link"
                            style={{
                              padding: 0,
                              color: '#718096',
                              textDecoration: 'none',
                              fontSize: '0.875rem',
                              fontWeight: '600',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '0.5rem',
                              transition: 'all 0.3s ease'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.color = '#4C8BF5'}
                            onMouseLeave={(e) => e.currentTarget.style.color = '#718096'}
                          >
                            <ThumbsUp size={16} /> Útil (12)
                          </Button>
                          <Button 
                            variant="link"
                            style={{
                              padding: 0,
                              color: '#718096',
                              textDecoration: 'none',
                              fontSize: '0.875rem',
                              fontWeight: '600',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '0.5rem',
                              transition: 'all 0.3s ease'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.color = '#4C8BF5'}
                            onMouseLeave={(e) => e.currentTarget.style.color = '#718096'}
                          >
                            <MessageSquare size={16} /> Comentar
                          </Button>
                        </div>
                      </Col>
                    </Row>
                  </Card.Body>
                </Card>
              )
            })}

            {resenasFiltradas.length === 0 && (
              <Card style={{
                border: 'none',
                borderRadius: '16px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                textAlign: 'center',
                padding: '3rem 2rem'
              }}>
                <Card.Body>
                  <div style={{
                    width: '80px',
                    height: '80px',
                    background: '#f8f9fa',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 1.5rem'
                  }}>
                    <Star size={40} color="#cbd5e0" />
                  </div>
                  <h5 style={{
                    fontSize: '1.25rem',
                    fontWeight: '700',
                    color: '#1a202c',
                    marginBottom: '0.5rem'
                  }}>
                    No hay reseñas con esta calificación
                  </h5>
                  <p style={{
                    color: '#718096',
                    fontSize: '0.9375rem',
                    marginBottom: 0
                  }}>
                    Intenta con otro filtro
                  </p>
                </Card.Body>
              </Card>
            )}
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default Resenas