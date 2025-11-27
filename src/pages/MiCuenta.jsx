import { useState, useEffect } from 'react'
import { Container, Row, Col, Card, Nav, Tab, Button, Form, Badge, ListGroup, ProgressBar } from 'react-bootstrap'
import { 
  User, 
  Package, 
  Wrench, 
  Heart, 
  Gift, 
  Lock, 
  BarChart3,
  Edit,
  Eye,
  MapPin,
  Trash2,
  ShoppingCart,
  Plus,
  Copy,
  CheckCircle,
  Award,
  TrendingUp,
  Mail,
  Phone,
  Calendar,
  Star,
  Zap,
  Truck,
  Clock,
  Smartphone,
  Battery,
  Headphones,
  Tag,
  Shield,
  Activity
} from 'lucide-react'

function MiCuenta() {
  const [usuario, setUsuario] = useState({
    nombre: 'Usuario',
    email: 'usuario@example.com',
    telefono: '300 123 4567',
    identificacion: '1234567890',
    municipio: 'Quibdó',
    fechaRegistro: '15 de Enero, 2025',
    puntosFidelidad: 450
  })

  // Cargar datos del usuario desde localStorage
  useEffect(() => {
    const usuarioGuardado = localStorage.getItem('usuario')
    if (usuarioGuardado) {
      const datosUsuario = JSON.parse(usuarioGuardado)
      setUsuario({
        nombre: `${datosUsuario.nombre || 'Usuario'} ${datosUsuario.apellido || ''}`.trim(),
        email: datosUsuario.email || 'usuario@example.com',
        telefono: datosUsuario.telefono || '300 123 4567',
        identificacion: datosUsuario.identificacion || '1234567890',
        municipio: datosUsuario.municipio || 'Quibdó',
        fechaRegistro: '15 de Enero, 2025',
        puntosFidelidad: 450
      })
    }
  }, [])

  const [pedidos] = useState([
    {
      id: 'PED-001',
      fecha: '20/01/2025',
      estado: 'Entregado',
      total: 135000,
      productos: 3,
      estadoColor: 'success'
    },
    {
      id: 'PED-002',
      fecha: '18/01/2025',
      estado: 'En camino',
      total: 89000,
      productos: 2,
      estadoColor: 'primary'
    },
    {
      id: 'PED-003',
      fecha: '10/01/2025',
      estado: 'Entregado',
      total: 45000,
      productos: 1,
      estadoColor: 'success'
    }
  ])

  const [reparaciones] = useState([
    {
      id: 'REP-001',
      equipo: 'iPhone 13',
      servicio: 'Cambio de pantalla',
      fecha: '22/01/2025',
      estado: 'Completado',
      precio: 150000,
      estadoColor: 'success'
    },
    {
      id: 'REP-002',
      equipo: 'Samsung Galaxy S21',
      servicio: 'Cambio de batería',
      fecha: '15/01/2025',
      estado: 'En proceso',
      precio: 80000,
      estadoColor: 'warning'
    }
  ])

  const [favoritos] = useState([
    { id: 1, nombre: 'Cargador Rápido USB-C', precio: 35000, icon: Zap },
    { id: 2, nombre: 'Auriculares Bluetooth Pro', precio: 89000, icon: Headphones },
    { id: 3, nombre: 'Power Bank 20000mAh', precio: 75000, icon: Battery }
  ])

  const [cupones] = useState([
    { 
      codigo: 'MEGA10', 
      descuento: '10%', 
      valido: '31/03/2025',
      descripcion: 'En toda la tienda',
      usado: false
    },
    { 
      codigo: 'PRIMERA20', 
      descuento: '20%', 
      valido: '15/02/2025',
      descripcion: 'Primera reparación',
      usado: false
    },
    { 
      codigo: 'ENVIOGRATIS', 
      descuento: 'Envío gratis', 
      valido: '28/02/2025',
      descripcion: 'Sin mínimo de compra',
      usado: true
    }
  ])

  const formatoPrecio = (precio) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(precio)
  }

  const nivelProgreso = (usuario.puntosFidelidad / 1000) * 100

  return (
    <div style={{ background: '#f8f9fa', minHeight: '100vh', paddingBottom: '3rem' }}>
      {/* Banner de Usuario */}
      <section style={{
        background: 'linear-gradient(135deg, #4C8BF5 0%, #8b5cf6 100%)',
        padding: '3rem 0',
        boxShadow: '0 4px 20px rgba(76, 139, 245, 0.3)'
      }}>
        <Container>
          <Row className="align-items-center">
            <Col md={2} className="text-center">
              <div style={{
                width: '100px',
                height: '100px',
                background: 'white',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto',
                boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
                border: '4px solid rgba(255,255,255,0.3)'
              }}>
                <User size={50} color="#4C8BF5" />
              </div>
            </Col>
            <Col md={7}>
              <h2 style={{
                fontSize: '2rem',
                fontWeight: '700',
                color: 'white',
                marginBottom: '0.5rem'
              }}>
                {usuario.nombre}
              </h2>
              <p style={{
                fontSize: '0.9375rem',
                color: 'rgba(255,255,255,0.9)',
                marginBottom: '1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem'
              }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Mail size={16} /> {usuario.email}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Phone size={16} /> {usuario.telefono}
                </span>
              </p>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <Badge style={{
                  background: 'rgba(255,255,255,0.2)',
                  color: 'white',
                  padding: '0.5rem 1rem',
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  borderRadius: '50px',
                  backdropFilter: 'blur(10px)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  <Calendar size={14} />
                  Cliente desde {usuario.fechaRegistro}
                </Badge>
                <Badge style={{
                  background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
                  color: 'white',
                  padding: '0.5rem 1rem',
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  borderRadius: '50px',
                  boxShadow: '0 4px 12px rgba(251, 191, 36, 0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  <Star size={14} />
                  {usuario.puntosFidelidad} Puntos
                </Badge>
              </div>
            </Col>
            <Col md={3} className="text-end">
              <Button style={{
                background: 'white',
                color: '#4C8BF5',
                border: 'none',
                borderRadius: '12px',
                padding: '0.75rem 1.5rem',
                fontWeight: '600',
                fontSize: '0.9375rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 6px 16px rgba(0,0,0,0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
              }}>
                <Edit size={18} /> Editar Perfil
              </Button>
            </Col>
          </Row>
        </Container>
      </section>

      <Container style={{ marginTop: '2rem' }}>
        <Tab.Container defaultActiveKey="resumen">
          <Row>
            {/* Menú Lateral */}
            <Col md={3}>
              <Card style={{
                border: 'none',
                borderRadius: '16px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                position: 'sticky',
                top: '2rem'
              }}>
                <Card.Body style={{ padding: '1rem' }}>
                  <Nav variant="pills" className="flex-column">
                    {[
                      { key: 'resumen', icon: BarChart3, label: 'Resumen' },
                      { key: 'pedidos', icon: Package, label: 'Mis Pedidos' },
                      { key: 'reparaciones', icon: Wrench, label: 'Mis Reparaciones' },
                      { key: 'favoritos', icon: Heart, label: 'Favoritos' },
                      { key: 'cupones', icon: Gift, label: 'Cupones' },
                      { key: 'datos', icon: User, label: 'Mis Datos' },
                      { key: 'seguridad', icon: Lock, label: 'Seguridad' }
                    ].map(item => {
                      const IconComponent = item.icon
                      return (
                        <Nav.Item key={item.key}>
                          <Nav.Link 
                            eventKey={item.key}
                            style={{
                              borderRadius: '12px',
                              padding: '0.875rem 1rem',
                              marginBottom: '0.5rem',
                              fontWeight: '600',
                              fontSize: '0.9375rem',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '0.75rem',
                              transition: 'all 0.3s ease',
                              color: '#718096',
                              border: 'none'
                            }}
                            className="nav-link-custom"
                          >
                            <IconComponent size={20} />
                            {item.label}
                          </Nav.Link>
                        </Nav.Item>
                      )
                    })}
                  </Nav>
                </Card.Body>
              </Card>
            </Col>

            {/* Contenido */}
            <Col md={9}>
              <Tab.Content>
                {/* TAB: Resumen */}
                <Tab.Pane eventKey="resumen">
                  <h4 style={{
                    fontSize: '1.5rem',
                    fontWeight: '700',
                    color: '#1a202c',
                    marginBottom: '1.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem'
                  }}>
                    <BarChart3 size={28} color="#4C8BF5" />
                    Resumen de mi Cuenta
                  </h4>
                  
                  <Row className="mb-4">
                    {[
                      { icon: Package, value: pedidos.length, label: 'Pedidos', color: '#4C8BF5' },
                      { icon: Wrench, value: reparaciones.length, label: 'Reparaciones', color: '#FFA726' },
                      { icon: Award, value: usuario.puntosFidelidad, label: 'Puntos', color: '#fbbf24' }
                    ].map((stat, index) => {
                      const IconComponent = stat.icon
                      return (
                        <Col md={4} key={index} className="mb-3">
                          <Card style={{
                            border: 'none',
                            borderRadius: '16px',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                            transition: 'all 0.3s ease',
                            cursor: 'pointer'
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-4px)';
                            e.currentTarget.style.boxShadow = '0 8px 16px rgba(0,0,0,0.12)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)';
                          }}>
                            <Card.Body style={{ padding: '1.5rem', textAlign: 'center' }}>
                              <div style={{
                                width: '56px',
                                height: '56px',
                                background: `${stat.color}15`,
                                borderRadius: '14px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 1rem'
                              }}>
                                <IconComponent size={28} color={stat.color} />
                              </div>
                              <h3 style={{
                                fontSize: '2rem',
                                fontWeight: '700',
                                color: '#1a202c',
                                marginBottom: '0.25rem'
                              }}>
                                {stat.value}
                              </h3>
                              <p style={{
                                fontSize: '0.875rem',
                                color: '#718096',
                                marginBottom: 0
                              }}>
                                {stat.label}
                              </p>
                            </Card.Body>
                          </Card>
                        </Col>
                      )
                    })}
                  </Row>

                  <Card style={{
                    border: 'none',
                    borderRadius: '16px',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                    marginBottom: '1.5rem',
                    background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)'
                  }}>
                    <Card.Body style={{ padding: '2rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                        <Gift size={24} color="#92400e" />
                        <h5 style={{ margin: 0, color: '#92400e', fontWeight: '700', fontSize: '1.25rem' }}>
                          Programa de Fidelidad
                        </h5>
                      </div>
                      <p style={{ marginBottom: '1rem', color: '#78350f', fontSize: '0.9375rem' }}>
                        Tienes <strong>{usuario.puntosFidelidad} puntos</strong>. 
                        Te faltan <strong>{1000 - usuario.puntosFidelidad} puntos</strong> para el siguiente nivel
                      </p>
                      <ProgressBar 
                        now={nivelProgreso} 
                        style={{
                          height: '20px',
                          borderRadius: '50px',
                          background: 'rgba(255, 255, 255, 0.5)',
                          marginBottom: '1rem'
                        }}
                      >
                        <div style={{
                          width: `${nivelProgreso}%`,
                          background: 'linear-gradient(90deg, #fbbf24 0%, #f59e0b 100%)',
                          borderRadius: '50px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'white',
                          fontWeight: '600',
                          fontSize: '0.875rem'
                        }}>
                          {Math.round(nivelProgreso)}%
                        </div>
                      </ProgressBar>
                      <div style={{ marginTop: '1.5rem' }}>
                        <h6 style={{ color: '#92400e', fontWeight: '700', marginBottom: '0.75rem' }}>Beneficios desbloqueados:</h6>
                        <ul style={{ color: '#78350f', fontSize: '0.9375rem', paddingLeft: '1.5rem', listStyle: 'none' }}>
                          <li style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <CheckCircle size={16} color="#16a34a" /> 10% de descuento en reparaciones
                          </li>
                          <li style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <CheckCircle size={16} color="#16a34a" /> Envío gratis en compras superiores a $50.000
                          </li>
                          <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Lock size={16} color="#92400e" /> 15% de descuento en accesorios (Próximo nivel)
                          </li>
                        </ul>
                      </div>
                    </Card.Body>
                  </Card>

                  <Card style={{
                    border: 'none',
                    borderRadius: '16px',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
                  }}>
                    <Card.Header style={{
                      background: 'white',
                      borderBottom: '1px solid #e2e8f0',
                      padding: '1.25rem 1.5rem'
                    }}>
                      <h6 style={{ 
                        margin: 0, 
                        fontWeight: '700', 
                        color: '#1a202c', 
                        fontSize: '1rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                      }}>
                        <Zap size={20} color="#4C8BF5" />
                        Acciones Rápidas
                      </h6>
                    </Card.Header>
                    <Card.Body style={{ padding: '1.5rem' }}>
                      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                        <Button style={{
                          background: '#4C8BF5',
                          border: 'none',
                          borderRadius: '12px',
                          padding: '0.75rem 1.5rem',
                          fontWeight: '600',
                          fontSize: '0.9375rem',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.5rem',
                          transition: 'all 0.3s ease'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.background = '#3a7de3'}
                        onMouseLeave={(e) => e.currentTarget.style.background = '#4C8BF5'}>
                          <ShoppingCart size={18} /> Ir a la Tienda
                        </Button>
                        <Button style={{
                          background: '#5FC88F',
                          border: 'none',
                          borderRadius: '12px',
                          padding: '0.75rem 1.5rem',
                          fontWeight: '600',
                          fontSize: '0.9375rem',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.5rem',
                          transition: 'all 0.3s ease'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.background = '#4db87b'}
                        onMouseLeave={(e) => e.currentTarget.style.background = '#5FC88F'}>
                          <Wrench size={18} /> Solicitar Reparación
                        </Button>
                        <Button style={{
                          background: '#0ea5e9',
                          border: 'none',
                          borderRadius: '12px',
                          padding: '0.75rem 1.5rem',
                          fontWeight: '600',
                          fontSize: '0.9375rem',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.5rem',
                          transition: 'all 0.3s ease'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.background = '#0c8fd0'}
                        onMouseLeave={(e) => e.currentTarget.style.background = '#0ea5e9'}>
                          <Package size={18} /> Rastrear Pedido
                        </Button>
                      </div>
                    </Card.Body>
                  </Card>
                </Tab.Pane>

                {/* TAB: Mis Pedidos */}
                <Tab.Pane eventKey="pedidos">
                  <h4 style={{
                    fontSize: '1.5rem',
                    fontWeight: '700',
                    color: '#1a202c',
                    marginBottom: '1.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem'
                  }}>
                    <Package size={28} color="#4C8BF5" />
                    Mis Pedidos
                  </h4>
                  
                  {pedidos.map(pedido => (
                    <Card key={pedido.id} style={{
                      border: 'none',
                      borderRadius: '16px',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                      marginBottom: '1rem',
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
                      <Card.Body style={{ padding: '1.5rem' }}>
                        <Row className="align-items-center">
                          <Col md={2}>
                            <strong style={{ color: '#1a202c', fontSize: '0.9375rem' }}>{pedido.id}</strong>
                            <br />
                            <small style={{ color: '#718096', fontSize: '0.875rem' }}>{pedido.fecha}</small>
                          </Col>
                          <Col md={3}>
                            <Badge style={{
                              background: pedido.estadoColor === 'success' ? '#5FC88F' : '#4C8BF5',
                              padding: '0.5rem 1rem',
                              fontSize: '0.8125rem',
                              fontWeight: '600',
                              borderRadius: '50px'
                            }}>
                              {pedido.estado}
                            </Badge>
                            <br />
                            <small style={{ color: '#718096', fontSize: '0.875rem' }}>{pedido.productos} producto(s)</small>
                          </Col>
                          <Col md={3}>
                            <strong style={{ color: '#1a202c', fontSize: '1.125rem' }}>{formatoPrecio(pedido.total)}</strong>
                          </Col>
                          <Col md={4} className="text-end">
                            <Button style={{
                              background: 'transparent',
                              border: '2px solid #4C8BF5',
                              color: '#4C8BF5',
                              borderRadius: '8px',
                              padding: '0.5rem 1rem',
                              fontWeight: '600',
                              fontSize: '0.875rem',
                              marginRight: '0.5rem',
                              transition: 'all 0.3s ease',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.5rem'
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.background = '#4C8BF5';
                              e.currentTarget.style.color = 'white';
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.background = 'transparent';
                              e.currentTarget.style.color = '#4C8BF5';
                            }}>
                              <Eye size={16} /> Ver Detalle
                            </Button>
                            <Button style={{
                              background: 'transparent',
                              border: '2px solid #718096',
                              color: '#718096',
                              borderRadius: '8px',
                              padding: '0.5rem 1rem',
                              fontWeight: '600',
                              fontSize: '0.875rem',
                              transition: 'all 0.3s ease',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.5rem'
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.background = '#718096';
                              e.currentTarget.style.color = 'white';
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.background = 'transparent';
                              e.currentTarget.style.color = '#718096';
                            }}>
                              <MapPin size={16} /> Rastrear
                            </Button>
                          </Col>
                        </Row>
                      </Card.Body>
                    </Card>
                  ))}
                </Tab.Pane>

                {/* TAB: Mis Reparaciones */}
                <Tab.Pane eventKey="reparaciones">
                  <h4 style={{
                    fontSize: '1.5rem',
                    fontWeight: '700',
                    color: '#1a202c',
                    marginBottom: '1.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem'
                  }}>
                    <Wrench size={28} color="#FFA726" />
                    Mis Reparaciones
                  </h4>
                  
                  {reparaciones.map(rep => (
                    <Card key={rep.id} style={{
                      border: 'none',
                      borderRadius: '16px',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                      marginBottom: '1rem',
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
                      <Card.Body style={{ padding: '1.5rem' }}>
                        <Row className="align-items-center">
                          <Col md={2}>
                            <strong style={{ color: '#1a202c', fontSize: '0.9375rem' }}>{rep.id}</strong>
                            <br />
                            <small style={{ color: '#718096', fontSize: '0.875rem' }}>{rep.fecha}</small>
                          </Col>
                          <Col md={4}>
                            <strong style={{ color: '#1a202c', fontSize: '0.9375rem' }}>{rep.equipo}</strong>
                            <br />
                            <small style={{ color: '#718096', fontSize: '0.875rem' }}>{rep.servicio}</small>
                          </Col>
                          <Col md={2}>
                            <Badge style={{
                              background: rep.estadoColor === 'success' ? '#5FC88F' : '#FFA726',
                              padding: '0.5rem 1rem',
                              fontSize: '0.8125rem',
                              fontWeight: '600',
                              borderRadius: '50px'
                            }}>
                              {rep.estado}
                            </Badge>
                          </Col>
                          <Col md={2}>
                            <strong style={{ color: '#1a202c', fontSize: '1.125rem' }}>{formatoPrecio(rep.precio)}</strong>
                          </Col>
                          <Col md={2} className="text-end">
                            <Button style={{
                              background: 'transparent',
                              border: '2px solid #4C8BF5',
                              color: '#4C8BF5',
                              borderRadius: '8px',
                              padding: '0.5rem 1rem',
                              fontWeight: '600',
                              fontSize: '0.875rem',
                              transition: 'all 0.3s ease',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.5rem'
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.background = '#4C8BF5';
                              e.currentTarget.style.color = 'white';
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.background = 'transparent';
                              e.currentTarget.style.color = '#4C8BF5';
                            }}>
                              <Eye size={16} /> Ver Estado
                            </Button>
                          </Col>
                        </Row>
                      </Card.Body>
                    </Card>
                  ))}

                  <Button style={{
                    width: '100%',
                    background: '#5FC88F',
                    border: 'none',
                    borderRadius: '12px',
                    padding: '1rem',
                    fontWeight: '600',
                    fontSize: '1rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                    transition: 'all 0.3s ease',
                    marginTop: '1rem'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = '#4db87b';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = '#5FC88F';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}>
                    <Plus size={20} /> Solicitar Nueva Reparación
                  </Button>
                </Tab.Pane>

                {/* TAB: Favoritos */}
                <Tab.Pane eventKey="favoritos">
                  <h4 style={{
                    fontSize: '1.5rem',
                    fontWeight: '700',
                    color: '#1a202c',
                    marginBottom: '1.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem'
                  }}>
                    <Heart size={28} color="#FF5C7C" />
                    Mis Favoritos
                  </h4>
                  
                  <Row>
                    {favoritos.map(fav => {
                      const IconComponent = fav.icon
                      return (
                        <Col md={4} key={fav.id} className="mb-3">
                          <Card style={{
                            border: 'none',
                            borderRadius: '16px',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                            height: '100%',
                            transition: 'all 0.3s ease'
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-4px)';
                            e.currentTarget.style.boxShadow = '0 8px 16px rgba(0,0,0,0.12)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)';
                          }}>
                            <Card.Body style={{ padding: '2rem', textAlign: 'center' }}>
                              <div style={{
                                width: '80px',
                                height: '80px',
                                background: 'linear-gradient(135deg, #4C8BF5 0%, #8b5cf6 100%)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 1.5rem',
                                boxShadow: '0 8px 24px rgba(76, 139, 245, 0.3)'
                              }}>
                                <IconComponent size={40} color="white" />
                              </div>
                              <h6 style={{
                                fontSize: '1rem',
                                fontWeight: '600',
                                color: '#1a202c',
                                marginBottom: '0.75rem'
                              }}>
                                {fav.nombre}
                              </h6>
                              <h5 style={{
                                fontSize: '1.5rem',
                                fontWeight: '700',
                                color: '#4C8BF5',
                                marginBottom: '1.5rem'
                              }}>
                                {formatoPrecio(fav.precio)}
                              </h5>
                              <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
                                <Button style={{
                                  background: '#4C8BF5',
                                  border: 'none',
                                  borderRadius: '8px',
                                  padding: '0.5rem 1rem',
                                  fontWeight: '600',
                                  fontSize: '0.875rem',
                                  flex: 1,
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  gap: '0.5rem',
                                  transition: 'all 0.3s ease'
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.background = '#3a7de3'}
                                onMouseLeave={(e) => e.currentTarget.style.background = '#4C8BF5'}>
                                  <ShoppingCart size={16} /> Agregar
                                </Button>
                                <Button style={{
                                  background: 'transparent',
                                  border: '2px solid #FF5C7C',
                                  color: '#FF5C7C',
                                  borderRadius: '8px',
                                  padding: '0.5rem 1rem',
                                  fontWeight: '600',
                                  fontSize: '0.875rem',
                                  transition: 'all 0.3s ease'
                                }}
                                onMouseEnter={(e) => {
                                  e.currentTarget.style.background = '#FF5C7C';
                                  e.currentTarget.style.color = 'white';
                                }}
                                onMouseLeave={(e) => {
                                  e.currentTarget.style.background = 'transparent';
                                  e.currentTarget.style.color = '#FF5C7C';
                                }}>
                                  <Trash2 size={16} />
                                </Button>
                              </div>
                            </Card.Body>
                          </Card>
                        </Col>
                      )
                    })}
                  </Row>
                </Tab.Pane>

                {/* TAB: Cupones */}
                <Tab.Pane eventKey="cupones">
                  <h4 style={{
                    fontSize: '1.5rem',
                    fontWeight: '700',
                    color: '#1a202c',
                    marginBottom: '1.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem'
                  }}>
                    <Gift size={28} color="#8b5cf6" />
                    Mis Cupones
                  </h4>
                  
                  {cupones.map((cupon, index) => (
                    <Card key={index} style={{
                      border: cupon.usado ? '2px dashed #cbd5e0' : '2px solid #e2e8f0',
                      borderRadius: '16px',
                      marginBottom: '1rem',
                      opacity: cupon.usado ? 0.6 : 1,
                      transition: 'all 0.3s ease',
                      background: cupon.usado ? '#f8f9fa' : 'white'
                    }}
                    onMouseEnter={(e) => {
                      if (!cupon.usado) {
                        e.currentTarget.style.borderColor = '#4C8BF5';
                        e.currentTarget.style.boxShadow = '0 4px 12px rgba(76, 139, 245, 0.15)';
                        e.currentTarget.style.transform = 'translateY(-2px)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!cupon.usado) {
                        e.currentTarget.style.borderColor = '#e2e8f0';
                        e.currentTarget.style.boxShadow = 'none';
                        e.currentTarget.style.transform = 'translateY(0)';
                      }
                    }}>
                      <Card.Body style={{ padding: '1.5rem' }}>
                        <Row className="align-items-center">
                          <Col md={3}>
                            <div style={{
                              background: 'linear-gradient(135deg, #4C8BF5 0%, #8b5cf6 100%)',
                              padding: '1rem',
                              borderRadius: '12px',
                              textAlign: 'center',
                              color: 'white',
                              fontWeight: '700',
                              fontSize: '1.125rem',
                              letterSpacing: '1px'
                            }}>
                              {cupon.codigo}
                            </div>
                          </Col>
                          <Col md={4}>
                            <h5 style={{
                              fontSize: '1.25rem',
                              fontWeight: '700',
                              color: '#1a202c',
                              marginBottom: '0.25rem'
                            }}>
                              {cupon.descuento}
                            </h5>
                            <small style={{ color: '#718096', fontSize: '0.875rem' }}>
                              {cupon.descripcion}
                            </small>
                          </Col>
                          <Col md={3}>
                            <small style={{ color: '#718096', fontSize: '0.875rem' }}>
                              Válido hasta:<br />
                              <strong style={{ color: '#1a202c' }}>{cupon.valido}</strong>
                            </small>
                          </Col>
                          <Col md={2} className="text-end">
                            {cupon.usado ? (
                              <Badge style={{
                                background: '#cbd5e0',
                                color: '#718096',
                                padding: '0.5rem 1rem',
                                fontSize: '0.875rem',
                                fontWeight: '600',
                                borderRadius: '50px'
                              }}>
                                Usado
                              </Badge>
                            ) : (
                              <Button style={{
                                background: 'transparent',
                                border: '2px solid #4C8BF5',
                                color: '#4C8BF5',
                                borderRadius: '8px',
                                padding: '0.5rem 1rem',
                                fontWeight: '600',
                                fontSize: '0.875rem',
                                transition: 'all 0.3s ease',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.5rem'
                              }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.background = '#4C8BF5';
                                e.currentTarget.style.color = 'white';
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.background = 'transparent';
                                e.currentTarget.style.color = '#4C8BF5';
                              }}>
                                <Copy size={16} /> Copiar
                              </Button>
                            )}
                          </Col>
                        </Row>
                      </Card.Body>
                    </Card>
                  ))}
                </Tab.Pane>

                {/* TAB: Mis Datos */}
                <Tab.Pane eventKey="datos">
                  <h4 style={{
                    fontSize: '1.5rem',
                    fontWeight: '700',
                    color: '#1a202c',
                    marginBottom: '1.5rem'
                  }}>
                    👤 Mis Datos Personales
                  </h4>
                  
                  <Card style={{
                    border: 'none',
                    borderRadius: '16px',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
                  }}>
                    <Card.Body style={{ padding: '2rem' }}>
                      <Form>
                        <Row>
                          <Col md={6}>
                            <Form.Group className="mb-3">
                              <Form.Label style={{ fontWeight: '600', color: '#1a202c', fontSize: '0.9375rem' }}>
                                Nombre Completo
                              </Form.Label>
                              <Form.Control 
                                type="text" 
                                defaultValue={usuario.nombre}
                                style={{
                                  borderRadius: '12px',
                                  border: '2px solid #e2e8f0',
                                  padding: '0.75rem 1rem',
                                  fontSize: '0.9375rem',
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
                              />
                            </Form.Group>
                          </Col>
                          <Col md={6}>
                            <Form.Group className="mb-3">
                              <Form.Label style={{ fontWeight: '600', color: '#1a202c', fontSize: '0.9375rem' }}>
                                Identificación
                              </Form.Label>
                              <Form.Control 
                                type="text" 
                                defaultValue={usuario.identificacion} 
                                disabled
                                style={{
                                  borderRadius: '12px',
                                  border: '2px solid #e2e8f0',
                                  padding: '0.75rem 1rem',
                                  fontSize: '0.9375rem',
                                  background: '#f8f9fa',
                                  color: '#718096'
                                }}
                              />
                            </Form.Group>
                          </Col>
                        </Row>

                        <Row>
                          <Col md={6}>
                            <Form.Group className="mb-3">
                              <Form.Label style={{ fontWeight: '600', color: '#1a202c', fontSize: '0.9375rem' }}>
                                Email
                              </Form.Label>
                              <Form.Control 
                                type="email" 
                                defaultValue={usuario.email}
                                style={{
                                  borderRadius: '12px',
                                  border: '2px solid #e2e8f0',
                                  padding: '0.75rem 1rem',
                                  fontSize: '0.9375rem',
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
                              />
                            </Form.Group>
                          </Col>
                          <Col md={6}>
                            <Form.Group className="mb-3">
                              <Form.Label style={{ fontWeight: '600', color: '#1a202c', fontSize: '0.9375rem' }}>
                                Teléfono
                              </Form.Label>
                              <Form.Control 
                                type="tel" 
                                defaultValue={usuario.telefono}
                                style={{
                                  borderRadius: '12px',
                                  border: '2px solid #e2e8f0',
                                  padding: '0.75rem 1rem',
                                  fontSize: '0.9375rem',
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
                              />
                            </Form.Group>
                          </Col>
                        </Row>

                        <Form.Group className="mb-4">
                          <Form.Label style={{ fontWeight: '600', color: '#1a202c', fontSize: '0.9375rem' }}>
                            Municipio de Residencia
                          </Form.Label>
                          <Form.Select 
                            defaultValue={usuario.municipio}
                            style={{
                              borderRadius: '12px',
                              border: '2px solid #e2e8f0',
                              padding: '0.75rem 1rem',
                              fontSize: '0.9375rem',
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
                            <option>Quibdó</option>
                            <option>Acandí</option>
                            <option>Alto Baudó</option>
                          </Form.Select>
                        </Form.Group>

                        <Button style={{
                          background: '#4C8BF5',
                          border: 'none',
                          borderRadius: '12px',
                          padding: '0.875rem 2rem',
                          fontWeight: '600',
                          fontSize: '1rem',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.5rem',
                          transition: 'all 0.3s ease',
                          boxShadow: '0 4px 12px rgba(76, 139, 245, 0.3)'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = '#3a7de3';
                          e.currentTarget.style.transform = 'translateY(-2px)';
                          e.currentTarget.style.boxShadow = '0 6px 16px rgba(76, 139, 245, 0.4)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = '#4C8BF5';
                          e.currentTarget.style.transform = 'translateY(0)';
                          e.currentTarget.style.boxShadow = '0 4px 12px rgba(76, 139, 245, 0.3)';
                        }}>
                          <CheckCircle size={20} /> Guardar Cambios
                        </Button>
                      </Form>
                    </Card.Body>
                  </Card>
                </Tab.Pane>

                {/* TAB: Seguridad */}
                <Tab.Pane eventKey="seguridad">
                  <h4 style={{
                    fontSize: '1.5rem',
                    fontWeight: '700',
                    color: '#1a202c',
                    marginBottom: '1.5rem'
                  }}>
                    🔒 Seguridad
                  </h4>
                  
                  <Card style={{
                    border: 'none',
                    borderRadius: '16px',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                    marginBottom: '1.5rem'
                  }}>
                    <Card.Header style={{
                      background: 'white',
                      borderBottom: '1px solid #e2e8f0',
                      padding: '1.25rem 1.5rem'
                    }}>
                      <h6 style={{ margin: 0, fontWeight: '700', color: '#1a202c', fontSize: '1rem' }}>
                        Cambiar Contraseña
                      </h6>
                    </Card.Header>
                    <Card.Body style={{ padding: '2rem' }}>
                      <Form>
                        <Form.Group className="mb-3">
                          <Form.Label style={{ fontWeight: '600', color: '#1a202c', fontSize: '0.9375rem' }}>
                            Contraseña Actual
                          </Form.Label>
                          <Form.Control 
                            type="password"
                            style={{
                              borderRadius: '12px',
                              border: '2px solid #e2e8f0',
                              padding: '0.75rem 1rem',
                              fontSize: '0.9375rem',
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
                          />
                        </Form.Group>
                        <Form.Group className="mb-3">
                          <Form.Label style={{ fontWeight: '600', color: '#1a202c', fontSize: '0.9375rem' }}>
                            Nueva Contraseña
                          </Form.Label>
                          <Form.Control 
                            type="password"
                            style={{
                              borderRadius: '12px',
                              border: '2px solid #e2e8f0',
                              padding: '0.75rem 1rem',
                              fontSize: '0.9375rem',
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
                          />
                        </Form.Group>
                        <Form.Group className="mb-4">
                          <Form.Label style={{ fontWeight: '600', color: '#1a202c', fontSize: '0.9375rem' }}>
                            Confirmar Nueva Contraseña
                          </Form.Label>
                          <Form.Control 
                            type="password"
                            style={{
                              borderRadius: '12px',
                              border: '2px solid #e2e8f0',
                              padding: '0.75rem 1rem',
                              fontSize: '0.9375rem',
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
                          />
                        </Form.Group>
                        <Button style={{
                          background: '#4C8BF5',
                          border: 'none',
                          borderRadius: '12px',
                          padding: '0.875rem 2rem',
                          fontWeight: '600',
                          fontSize: '1rem',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.5rem',
                          transition: 'all 0.3s ease',
                          boxShadow: '0 4px 12px rgba(76, 139, 245, 0.3)'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = '#3a7de3';
                          e.currentTarget.style.transform = 'translateY(-2px)';
                          e.currentTarget.style.boxShadow = '0 6px 16px rgba(76, 139, 245, 0.4)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = '#4C8BF5';
                          e.currentTarget.style.transform = 'translateY(0)';
                          e.currentTarget.style.boxShadow = '0 4px 12px rgba(76, 139, 245, 0.3)';
                        }}>
                          <Lock size={20} /> Actualizar Contraseña
                        </Button>
                      </Form>
                    </Card.Body>
                  </Card>

                  <Card style={{
                    border: 'none',
                    borderRadius: '16px',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
                  }}>
                    <Card.Header style={{
                      background: 'white',
                      borderBottom: '1px solid #e2e8f0',
                      padding: '1.25rem 1.5rem'
                    }}>
                      <h6 style={{ margin: 0, fontWeight: '700', color: '#1a202c', fontSize: '1rem' }}>
                        Actividad Reciente
                      </h6>
                    </Card.Header>
                    <ListGroup variant="flush">
                      {[
                        { icon: '✅', text: 'Inicio de sesión exitoso', fecha: '24/01/2025 10:30 AM' },
                        { icon: '📦', text: 'Pedido realizado', fecha: '20/01/2025 3:45 PM' },
                        { icon: '👤', text: 'Perfil actualizado', fecha: '15/01/2025 2:20 PM' }
                      ].map((actividad, index) => (
                        <ListGroup.Item 
                          key={index}
                          style={{
                            padding: '1.25rem 1.5rem',
                            transition: 'background 0.2s ease',
                            borderLeft: '4px solid transparent'
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.background = '#f8f9fa';
                            e.currentTarget.style.borderLeftColor = '#4C8BF5';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'white';
                            e.currentTarget.style.borderLeftColor = 'transparent';
                          }}
                        >
                          <Row className="align-items-center">
                            <Col xs={1}>
                              <span style={{ fontSize: '1.5rem' }}>{actividad.icon}</span>
                            </Col>
                            <Col xs={8}>
                              <span style={{ color: '#1a202c', fontWeight: '600', fontSize: '0.9375rem' }}>
                                {actividad.text}
                              </span>
                            </Col>
                            <Col xs={3} className="text-end">
                              <small style={{ color: '#718096', fontSize: '0.8125rem' }}>
                                {actividad.fecha}
                              </small>
                            </Col>
                          </Row>
                        </ListGroup.Item>
                      ))}
                    </ListGroup>
                  </Card>
                </Tab.Pane>
              </Tab.Content>
            </Col>
          </Row>
        </Tab.Container>
      </Container>

      <style>{`
        .nav-link-custom.active {
          background: linear-gradient(135deg, #4C8BF5 0%, #8b5cf6 100%) !important;
          color: white !important;
          box-shadow: 0 4px 12px rgba(76, 139, 245, 0.3);
        }
        
        .nav-link-custom:hover:not(.active) {
          background: #f8f9fa !important;
          color: #4C8BF5 !important;
        }
      `}</style>
    </div>
  )
}

export default MiCuenta