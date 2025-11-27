import React, { useState, useEffect } from 'react';
import { Plus, CreditCard, TrendingUp, Wallet, Star, Inbox, PieChart, PlusCircle, BookOpen, Video, Calculator, Headphones, ArrowUpRight, ArrowRight, CheckCircle, Clock, XCircle } from 'lucide-react';

const Dashboard = () => {
  const [userData, setUserData] = useState({
    name: 'Usuario',
    creditos: [],
    inversiones: [],
    totalCreditos: 0,
    totalInversiones: 0,
    score: 750
  });
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setTimeout(() => {
          setUserData({
            name: 'Juan Pérez',
            creditos: [
              {
                id: 1,
                tipo_nombre: 'Crédito Personal',
                estado: 'aprobado',
                monto_solicitado: 50000,
                plazo_meses: 24,
                tasa_interes: 12.5
              },
              {
                id: 2,
                tipo_nombre: 'Crédito Hipotecario',
                estado: 'pendiente',
                monto_solicitado: 500000,
                plazo_meses: 240,
                tasa_interes: 8.9
              }
            ],
            inversiones: [
              {
                id: 1,
                producto_nombre: 'Fondo de Inversión Mixto',
                fecha_inversion: '2024-01-15',
                monto_invertido: 100000,
                rentabilidad_actual: 8500,
                rentabilidad_anual: 8.5,
                estado: 'activa'
              }
            ],
            totalCreditos: 50000,
            totalInversiones: 108500,
            score: 750
          });
          setLoading(false);
          setTimeout(() => setMounted(true), 50);
        }, 1000);
      } catch (error) {
        console.error('Error fetching data:', error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const getEstadoBadgeStyle = (estado) => {
    const base = {
      padding: '0.25rem 0.75rem',
      borderRadius: '9999px',
      fontSize: '0.875rem',
      fontWeight: '600',
      transition: 'all 0.3s ease',
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.25rem'
    };
    switch(estado) {
      case 'aprobado': 
        return {...base, backgroundColor: '#d1fae5', color: '#065f46'};
      case 'pendiente': 
        return {...base, backgroundColor: '#fef3c7', color: '#92400e'};
      case 'rechazado': 
        return {...base, backgroundColor: '#fee2e2', color: '#991b1b'};
      default: 
        return {...base, backgroundColor: '#dbeafe', color: '#1e40af'};
    }
  };

  const getEstadoIcon = (estado) => {
    switch(estado) {
      case 'aprobado': 
        return <CheckCircle style={{height: '1rem', width: '1rem'}} />;
      case 'pendiente': 
        return <Clock style={{height: '1rem', width: '1rem'}} />;
      case 'rechazado': 
        return <XCircle style={{height: '1rem', width: '1rem'}} />;
      default: 
        return null;
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('es-CO');
  };

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        backgroundColor: '#f9fafb',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
      }}>
        <div style={{textAlign: 'center'}}>
          <style>
            {`
              @keyframes spin { 
                to { transform: rotate(360deg); } 
              }
              @keyframes pulse {
                0%, 100% { opacity: 1; }
                50% { opacity: 0.5; }
              }
              @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
              }
              @keyframes slideUp {
                from { 
                  opacity: 0; 
                  transform: translateY(20px); 
                }
                to { 
                  opacity: 1; 
                  transform: translateY(0); 
                }
              }
              @keyframes slideDown {
                from { 
                  opacity: 0; 
                  transform: translateY(-20px); 
                }
                to { 
                  opacity: 1; 
                  transform: translateY(0); 
                }
              }
              @keyframes scaleIn {
                from { 
                  opacity: 0; 
                  transform: scale(0.9); 
                }
                to { 
                  opacity: 1; 
                  transform: scale(1); 
                }
              }
              @keyframes shimmer {
                0% { background-position: -1000px 0; }
                100% { background-position: 1000px 0; }
              }
            `}
          </style>
          <div style={{
            animation: 'spin 1s linear infinite',
            borderRadius: '9999px',
            height: '3rem',
            width: '3rem',
            border: '3px solid #f3f4f6',
            borderTopColor: '#d97706',
            margin: '0 auto',
            boxShadow: '0 4px 6px -1px rgba(217, 119, 6, 0.1)'
          }}></div>
          <p style={{
            marginTop: '1.5rem', 
            color: '#4b5563',
            fontWeight: '500',
            animation: 'pulse 2s ease-in-out infinite'
          }}>
            Cargando dashboard...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#f9fafb',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      <style>
        {`
          @keyframes spin { 
            to { transform: rotate(360deg); } 
          }
          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.5; }
          }
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          @keyframes slideUp {
            from { 
              opacity: 0; 
              transform: translateY(20px); 
            }
            to { 
              opacity: 1; 
              transform: translateY(0); 
            }
          }
          @keyframes slideDown {
            from { 
              opacity: 0; 
              transform: translateY(-20px); 
            }
            to { 
              opacity: 1; 
              transform: translateY(0); 
            }
          }
          @keyframes scaleIn {
            from { 
              opacity: 0; 
              transform: scale(0.95); 
            }
            to { 
              opacity: 1; 
              transform: scale(1); 
            }
          }
          
          .card {
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          }
          
          .card:hover {
            transform: translateY(-4px);
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
          }
          
          .btn {
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            position: relative;
            overflow: hidden;
          }
          
          .btn::before {
            content: '';
            position: absolute;
            top: 50%;
            left: 50%;
            width: 0;
            height: 0;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transform: translate(-50%, -50%);
            transition: width 0.6s, height 0.6s;
          }
          
          .btn:hover::before {
            width: 300px;
            height: 300px;
          }
          
          .btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 20px -5px rgba(0, 0, 0, 0.2);
          }
          
          .btn:active {
            transform: translateY(0);
          }
          
          .icon-wrapper {
            transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          }
          
          .card:hover .icon-wrapper {
            transform: scale(1.1) rotate(5deg);
          }
          
          .link-btn {
            position: relative;
            transition: all 0.3s ease;
          }
          
          .link-btn::after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 0;
            width: 0;
            height: 2px;
            background: currentColor;
            transition: width 0.3s ease;
          }
          
          .link-btn:hover::after {
            width: 100%;
          }
          
          .link-btn:hover {
            transform: translateX(4px);
          }
          
          .stat-card {
            position: relative;
            overflow: hidden;
          }
          
          .stat-card::before {
            content: '';
            position: absolute;
            top: -50%;
            right: -50%;
            width: 200%;
            height: 200%;
            background: radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%);
            transform: scale(0);
            transition: transform 0.6s ease;
          }
          
          .stat-card:hover::before {
            transform: scale(1);
          }
          
          .fade-in {
            animation: fadeIn 0.6s ease-out forwards;
          }
          
          .slide-up {
            animation: slideUp 0.6s ease-out forwards;
          }
          
          .slide-down {
            animation: slideDown 0.6s ease-out forwards;
          }
          
          .scale-in {
            animation: scaleIn 0.6s ease-out forwards;
          }
        `}
      </style>

      {/* Header */}
      <header style={{
        background: 'linear-gradient(135deg, #000000 0%, #1f2937 50%, #000000 100%)',
        color: 'white',
        padding: '3rem 0',
        position: 'relative',
        overflow: 'hidden'
      }}
      className={mounted ? 'slide-down' : ''}
      >
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(circle at 20% 50%, rgba(251, 191, 36, 0.1) 0%, transparent 50%)',
          pointerEvents: 'none'
        }}></div>
        <div style={{maxWidth: '80rem', margin: '0 auto', padding: '0 1rem', position: 'relative'}}>
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem'}}>
            <div>
              <h1 style={{
                fontSize: '1.875rem', 
                fontWeight: 'bold', 
                marginBottom: '0.5rem',
                background: 'linear-gradient(to right, #ffffff, #fbbf24)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>
                Bienvenido, <span style={{color: '#fbbf24'}}>{userData.name}</span>
              </h1>
              <p style={{color: '#9ca3af', fontSize: '1rem'}}>Aquí está un resumen de tus finanzas</p>
            </div>
            <div style={{display: 'flex', gap: '1rem', flexWrap: 'wrap'}}>
              <button className="btn" style={{
                background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
                color: '#000',
                padding: '0.75rem 1.5rem',
                borderRadius: '0.75rem',
                fontWeight: '600',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                boxShadow: '0 4px 6px -1px rgba(251, 191, 36, 0.3)'
              }}>
                <Plus style={{height: '1.25rem', width: '1.25rem'}} />
                Nuevo Crédito
              </button>
              <button className="btn" style={{
                backgroundColor: 'white',
                color: '#000',
                padding: '0.75rem 1.5rem',
                borderRadius: '0.75rem',
                fontWeight: '600',
                border: '2px solid transparent',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
              }}>
                <TrendingUp style={{height: '1.25rem', width: '1.25rem'}} />
                Nueva Inversión
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Resumen de Cuentas */}
      <section style={{padding: '2rem 0'}}>
        <div style={{maxWidth: '80rem', margin: '0 auto', padding: '0 1rem'}}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '1.5rem'
          }}>
            {/* Total Créditos */}
            <div 
              className={`card stat-card ${mounted ? 'scale-in' : ''}`}
              style={{
                backgroundColor: 'white', 
                borderRadius: '1rem', 
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', 
                padding: '1.5rem',
                border: '1px solid #f3f4f6',
                animationDelay: '0.1s',
                opacity: 0,
                ...(mounted && {opacity: 1})
              }}
            >
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem'}}>
                <div className="icon-wrapper" style={{
                  width: '3.5rem', 
                  height: '3.5rem', 
                  background: 'linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)', 
                  borderRadius: '1rem', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  boxShadow: '0 4px 6px -1px rgba(220, 38, 38, 0.2)'
                }}>
                  <CreditCard style={{color: '#dc2626', height: '1.75rem', width: '1.75rem'}} />
                </div>
                <span style={{fontSize: '0.75rem', color: '#6b7280', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em'}}>Créditos</span>
              </div>
              <div style={{fontSize: '1.75rem', fontWeight: 'bold', marginBottom: '0.25rem', color: '#111827'}}>{formatCurrency(userData.totalCreditos)}</div>
              <div style={{fontSize: '0.875rem', color: '#6b7280', display: 'flex', alignItems: 'center', gap: '0.25rem'}}>
                <span>{userData.creditos.length} activos</span>
              </div>
            </div>

            {/* Total Inversiones */}
            <div 
              className={`card stat-card ${mounted ? 'scale-in' : ''}`}
              style={{
                backgroundColor: 'white', 
                borderRadius: '1rem', 
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', 
                padding: '1.5rem',
                border: '1px solid #f3f4f6',
                animationDelay: '0.2s',
                opacity: 0,
                ...(mounted && {opacity: 1})
              }}
            >
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem'}}>
                <div className="icon-wrapper" style={{
                  width: '3.5rem', 
                  height: '3.5rem', 
                  background: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)', 
                  borderRadius: '1rem', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  boxShadow: '0 4px 6px -1px rgba(5, 150, 105, 0.2)'
                }}>
                  <TrendingUp style={{color: '#059669', height: '1.75rem', width: '1.75rem'}} />
                </div>
                <span style={{fontSize: '0.75rem', color: '#6b7280', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em'}}>Inversiones</span>
              </div>
              <div style={{fontSize: '1.75rem', fontWeight: 'bold', marginBottom: '0.25rem', color: '#111827'}}>{formatCurrency(userData.totalInversiones)}</div>
              <div style={{fontSize: '0.875rem', color: '#059669', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.25rem'}}>
                <ArrowUpRight style={{height: '1rem', width: '1rem'}} />
                <span>+{userData.inversiones.length} productos</span>
              </div>
            </div>

            {/* Balance Neto */}
            <div 
              className={`card stat-card ${mounted ? 'scale-in' : ''}`}
              style={{
                backgroundColor: 'white', 
                borderRadius: '1rem', 
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', 
                padding: '1.5rem',
                border: '1px solid #f3f4f6',
                animationDelay: '0.3s',
                opacity: 0,
                ...(mounted && {opacity: 1})
              }}
            >
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem'}}>
                <div className="icon-wrapper" style={{
                  width: '3.5rem', 
                  height: '3.5rem', 
                  background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)', 
                  borderRadius: '1rem', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  boxShadow: '0 4px 6px -1px rgba(217, 119, 6, 0.2)'
                }}>
                  <Wallet style={{color: '#d97706', height: '1.75rem', width: '1.75rem'}} />
                </div>
                <span style={{fontSize: '0.75rem', color: '#6b7280', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em'}}>Balance</span>
              </div>
              <div style={{fontSize: '1.75rem', fontWeight: 'bold', marginBottom: '0.25rem', color: '#111827'}}>
                {formatCurrency(userData.totalInversiones - userData.totalCreditos)}
              </div>
              <div style={{fontSize: '0.875rem', color: '#6b7280'}}>Neto</div>
            </div>

            {/* Score de Crédito */}
            <div 
              className={`card stat-card ${mounted ? 'scale-in' : ''}`}
              style={{
                backgroundColor: 'white', 
                borderRadius: '1rem', 
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', 
                padding: '1.5rem',
                border: '1px solid #f3f4f6',
                animationDelay: '0.4s',
                opacity: 0,
                ...(mounted && {opacity: 1})
              }}
            >
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem'}}>
                <div className="icon-wrapper" style={{
                  width: '3.5rem', 
                  height: '3.5rem', 
                  background: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)', 
                  borderRadius: '1rem', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  boxShadow: '0 4px 6px -1px rgba(37, 99, 235, 0.2)'
                }}>
                  <Star style={{color: '#2563eb', height: '1.75rem', width: '1.75rem', fill: '#2563eb'}} />
                </div>
                <span style={{fontSize: '0.75rem', color: '#6b7280', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em'}}>Score</span>
              </div>
              <div style={{fontSize: '1.75rem', fontWeight: 'bold', marginBottom: '0.25rem', color: '#111827'}}>{userData.score}</div>
              <div style={{fontSize: '0.875rem', color: '#2563eb', fontWeight: '600'}}>Excelente</div>
            </div>
          </div>
        </div>
      </section>

      {/* Contenido Principal */}
      <section style={{padding: '2rem 0', paddingBottom: '4rem'}}>
        <div style={{maxWidth: '80rem', margin: '0 auto', padding: '0 1rem'}}>
          <div style={{display: 'grid', gridTemplateColumns: '1fr', gap: '2rem'}}>
            {/* Columna Principal */}
            <div style={{display: 'flex', flexDirection: 'column', gap: '2rem'}}>
              {/* Mis Créditos */}
              <div 
                className={`card ${mounted ? 'slide-up' : ''}`}
                style={{
                  backgroundColor: 'white', 
                  borderRadius: '1rem', 
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', 
                  padding: '2rem',
                  border: '1px solid #f3f4f6',
                  animationDelay: '0.5s',
                  opacity: 0,
                  ...(mounted && {opacity: 1})
                }}
              >
                <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem'}}>
                  <h2 style={{fontSize: '1.5rem', fontWeight: 'bold', color: '#111827', display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
                    <CreditCard style={{height: '1.75rem', width: '1.75rem', color: '#dc2626'}} />
                    Mis Créditos
                  </h2>
                  <button className="link-btn" style={{
                    color: '#d97706', 
                    fontWeight: '600', 
                    background: 'none', 
                    border: 'none', 
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.25rem'
                  }}>
                    <PlusCircle style={{height: '1.125rem', width: '1.125rem'}} />
                    Solicitar Nuevo
                  </button>
                </div>

                {userData.creditos.length === 0 ? (
                  <div style={{textAlign: 'center', padding: '3rem 0'}}>
                    <div style={{
                      width: '5rem',
                      height: '5rem',
                      margin: '0 auto 1.5rem',
                      background: 'linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%)',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <Inbox style={{height: '2.5rem', width: '2.5rem', color: '#9ca3af'}} />
                    </div>
                    <p style={{color: '#6b7280', marginBottom: '1.5rem', fontSize: '1.125rem', fontWeight: '500'}}>No tienes créditos activos</p>
                    <button className="btn" style={{
                      background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
                      color: '#000',
                      padding: '0.75rem 2rem',
                      borderRadius: '0.75rem',
                      fontWeight: '600',
                      border: 'none',
                      cursor: 'pointer',
                      boxShadow: '0 4px 6px -1px rgba(251, 191, 36, 0.3)'
                    }}>
                      Explorar Créditos
                    </button>
                  </div>
                ) : (
                  <div style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
                    {userData.creditos.map((credito, index) => (
                      <div key={credito.id} className="card" style={{
                        border: '1px solid #e5e7eb',
                        borderRadius: '0.75rem',
                        padding: '1.5rem',
                        background: 'linear-gradient(to right, #ffffff 0%, #fafafa 100%)',
                        animationDelay: `${0.6 + index * 0.1}s`
                      }}>
                        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem'}}>
                          <div>
                            <h3 style={{fontWeight: 'bold', fontSize: '1.125rem', color: '#111827', marginBottom: '0.25rem'}}>{credito.tipo_nombre}</h3>
                            <p style={{fontSize: '0.875rem', color: '#6b7280'}}>Solicitud #{String(credito.id).padStart(6, '0')}</p>
                          </div>
                          <span style={getEstadoBadgeStyle(credito.estado)}>
                            {getEstadoIcon(credito.estado)}
                            {credito.estado.charAt(0).toUpperCase() + credito.estado.slice(1)}
                          </span>
                        </div>
                        <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', fontSize: '0.875rem', marginBottom: '1rem'}}>
                          <div style={{padding: '0.75rem', backgroundColor: '#f9fafb', borderRadius: '0.5rem'}}>
                            <p style={{color: '#6b7280', marginBottom: '0.25rem', fontWeight: '500'}}>Monto</p>
                            <p style={{fontWeight: 'bold', color: '#111827', fontSize: '1rem'}}>{formatCurrency(credito.monto_solicitado)}</p>
                          </div>
                          <div style={{padding: '0.75rem', backgroundColor: '#f9fafb', borderRadius: '0.5rem'}}>
                            <p style={{color: '#6b7280', marginBottom: '0.25rem', fontWeight: '500'}}>Plazo</p>
                            <p style={{fontWeight: 'bold', color: '#111827', fontSize: '1rem'}}>{credito.plazo_meses} meses</p>
                          </div>
                          <div style={{padding: '0.75rem', backgroundColor: '#f9fafb', borderRadius: '0.5rem'}}>
                            <p style={{color: '#6b7280', marginBottom: '0.25rem', fontWeight: '500'}}>Tasa</p>
                            <p style={{fontWeight: 'bold', color: '#111827', fontSize: '1rem'}}>{credito.tasa_interes.toFixed(2)}%</p>
                          </div>
                        </div>
                        <div style={{display: 'flex', gap: '1rem', paddingTop: '0.75rem', borderTop: '1px solid #e5e7eb'}}>
                          <button className="link-btn" style={{
                            color: '#d97706', 
                            fontWeight: '600', 
                            fontSize: '0.875rem', 
                            background: 'none', 
                            border: 'none', 
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.25rem'
                          }}>
                            Ver Detalles
                            <ArrowRight style={{height: '1rem', width: '1rem'}} />
                          </button>
                          {(credito.estado === 'aprobado' || credito.estado === 'desembolsado') && (
                            <button className="link-btn" style={{
                              color: '#2563eb', 
                              fontWeight: '600', 
                              fontSize: '0.875rem', 
                              background: 'none', 
                              border: 'none', 
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '0.25rem'
                            }}>
                              Ver Pagos
                              <ArrowRight style={{height: '1rem', width: '1rem'}} />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Mis Inversiones */}
              <div 
                className={`card ${mounted ? 'slide-up' : ''}`}
                style={{
                  backgroundColor: 'white', 
                  borderRadius: '1rem', 
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', 
                  padding: '2rem',
                  border: '1px solid #f3f4f6',
                  animationDelay: '0.7s',
                  opacity: 0,
                  ...(mounted && {opacity: 1})
                }}
              >
                <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem'}}>
                  <h2 style={{fontSize: '1.5rem', fontWeight: 'bold', color: '#111827', display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
                    <TrendingUp style={{height: '1.75rem', width: '1.75rem', color: '#059669'}} />
                    Mis Inversiones
                  </h2>
                  <button className="link-btn" style={{
                    color: '#d97706', 
                    fontWeight: '600', 
                    background: 'none', 
                    border: 'none', 
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.25rem'
                  }}>
                    <PlusCircle style={{height: '1.125rem', width: '1.125rem'}} />
                    Nueva Inversión
                  </button>
                </div>

                {userData.inversiones.length === 0 ? (
                  <div style={{textAlign: 'center', padding: '3rem 0'}}>
                    <div style={{
                      width: '5rem',
                      height: '5rem',
                      margin: '0 auto 1.5rem',
                      background: 'linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%)',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <PieChart style={{height: '2.5rem', width: '2.5rem', color: '#9ca3af'}} />
                    </div>
                    <p style={{color: '#6b7280', marginBottom: '1.5rem', fontSize: '1.125rem', fontWeight: '500'}}>No tienes inversiones activas</p>
                    <button className="btn" style={{
                      background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
                      color: '#000',
                      padding: '0.75rem 2rem',
                      borderRadius: '0.75rem',
                      fontWeight: '600',
                      border: 'none',
                      cursor: 'pointer',
                      boxShadow: '0 4px 6px -1px rgba(251, 191, 36, 0.3)'
                    }}>
                      Comenzar a Invertir
                    </button>
                  </div>
                ) : (
                  <div style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
                    {userData.inversiones.map((inversion, index) => (
                      <div key={inversion.id} className="card" style={{
                        border: '1px solid #e5e7eb',
                        borderRadius: '0.75rem',
                        padding: '1.5rem',
                        background: 'linear-gradient(to right, #ffffff 0%, #fafafa 100%)',
                        animationDelay: `${0.8 + index * 0.1}s`
                      }}>
                        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem'}}>
                          <div>
                            <h3 style={{fontWeight: 'bold', fontSize: '1.125rem', color: '#111827', marginBottom: '0.25rem'}}>{inversion.producto_nombre}</h3>
                            <p style={{fontSize: '0.875rem', color: '#6b7280'}}>Desde {formatDate(inversion.fecha_inversion)}</p>
                          </div>
                          <div style={{
                            textAlign: 'right',
                            padding: '0.5rem 1rem',
                            background: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)',
                            borderRadius: '0.75rem'
                          }}>
                            <p style={{color: '#059669', fontWeight: 'bold', fontSize: '1.125rem', display: 'flex', alignItems: 'center', gap: '0.25rem'}}>
                              <ArrowUpRight style={{height: '1rem', width: '1rem'}} />
                              +{inversion.rentabilidad_anual.toFixed(2)}%
                            </p>
                            <p style={{fontSize: '0.75rem', color: '#065f46', fontWeight: '600'}}>anual</p>
                          </div>
                        </div>
                        <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', fontSize: '0.875rem', marginBottom: '1rem'}}>
                          <div style={{padding: '0.75rem', backgroundColor: '#f9fafb', borderRadius: '0.5rem'}}>
                            <p style={{color: '#6b7280', marginBottom: '0.25rem', fontWeight: '500'}}>Invertido</p>
                            <p style={{fontWeight: 'bold', color: '#111827', fontSize: '1rem'}}>{formatCurrency(inversion.monto_invertido)}</p>
                          </div>
                          <div style={{padding: '0.75rem', backgroundColor: '#d1fae5', borderRadius: '0.5rem'}}>
                            <p style={{color: '#065f46', marginBottom: '0.25rem', fontWeight: '500'}}>Ganancia</p>
                            <p style={{fontWeight: 'bold', color: '#059669', fontSize: '1rem'}}>{formatCurrency(inversion.rentabilidad_actual)}</p>
                          </div>
                          <div style={{padding: '0.75rem', backgroundColor: '#f9fafb', borderRadius: '0.5rem'}}>
                            <p style={{color: '#6b7280', marginBottom: '0.25rem', fontWeight: '500'}}>Valor Total</p>
                            <p style={{fontWeight: 'bold', color: '#111827', fontSize: '1rem'}}>
                              {formatCurrency(inversion.monto_invertido + inversion.rentabilidad_actual)}
                            </p>
                          </div>
                        </div>
                        <div style={{paddingTop: '0.75rem', borderTop: '1px solid #e5e7eb'}}>
                          <button className="link-btn" style={{
                            color: '#d97706', 
                            fontWeight: '600', 
                            fontSize: '0.875rem', 
                            background: 'none', 
                            border: 'none', 
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.25rem'
                          }}>
                            Ver Detalles
                            <ArrowRight style={{height: '1rem', width: '1rem'}} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Sidebar */}
              <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem'}}>
                {/* Acciones Rápidas */}
                <div 
                  className={`card ${mounted ? 'scale-in' : ''}`}
                  style={{
                    backgroundColor: 'white', 
                    borderRadius: '1rem', 
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', 
                    padding: '1.5rem',
                    border: '1px solid #f3f4f6',
                    animationDelay: '0.9s',
                    opacity: 0,
                    ...(mounted && {opacity: 1})
                  }}
                >
                  <h3 style={{fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem', color: '#111827'}}>Acciones Rápidas</h3>
                  <div style={{display: 'flex', flexDirection: 'column', gap: '0.75rem'}}>
                    <button className="btn" style={{
                      width: '100%',
                      textAlign: 'left',
                      padding: '1rem',
                      backgroundColor: '#fef3c7',
                      borderRadius: '0.75rem',
                      border: 'none',
                      cursor: 'pointer'
                    }}>
                      <div style={{display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
                        <div style={{
                          width: '2.5rem',
                          height: '2.5rem',
                          background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
                          borderRadius: '0.75rem',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          boxShadow: '0 4px 6px -1px rgba(251, 191, 36, 0.3)'
                        }}>
                          <PlusCircle style={{color: '#000', height: '1.5rem', width: '1.5rem'}} />
                        </div>
                        <div>
                          <p style={{fontWeight: '600', color: '#111827'}}>Solicitar Crédito</p>
                          <p style={{fontSize: '0.75rem', color: '#6b7280'}}>Rápido y fácil</p>
                        </div>
                      </div>
                    </button>
                    <button className="btn" style={{
                      width: '100%',
                      textAlign: 'left',
                      padding: '1rem',
                      backgroundColor: '#d1fae5',
                      borderRadius: '0.75rem',
                      border: 'none',
                      cursor: 'pointer'
                    }}>
                      <div style={{display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
                        <div style={{
                          width: '2.5rem',
                          height: '2.5rem',
                          background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                          borderRadius: '0.75rem',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          boxShadow: '0 4px 6px -1px rgba(5, 150, 105, 0.3)'
                        }}>
                          <TrendingUp style={{color: '#fff', height: '1.5rem', width: '1.5rem'}} />
                        </div>
                        <div>
                          <p style={{fontWeight: '600', color: '#111827'}}>Nueva Inversión</p>
                          <p style={{fontSize: '0.75rem', color: '#6b7280'}}>Haz crecer tu dinero</p>
                        </div>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Recursos Educativos */}
                <div 
                  className={`card ${mounted ? 'scale-in' : ''}`}
                  style={{
                    background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
                    borderRadius: '1rem',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                    padding: '1.5rem',
                    border: '1px solid #fde68a',
                    animationDelay: '1s',
                    opacity: 0,
                    ...(mounted && {opacity: 1})
                  }}
                >
                  <h3 style={{fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem', color: '#111827'}}>Recursos Educativos</h3>
                  <div style={{display: 'flex', flexDirection: 'column', gap: '0.75rem'}}>
                    <button className="btn" style={{
                      width: '100%', 
                      textAlign: 'left', 
                      fontSize: '0.875rem', 
                      background: 'rgba(255, 255, 255, 0.7)', 
                      border: 'none', 
                      cursor: 'pointer',
                      padding: '0.75rem',
                      borderRadius: '0.5rem',
                      backdropFilter: 'blur(10px)'
                    }}>
                      <div style={{display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
                        <div style={{
                          width: '2rem',
                          height: '2rem',
                          backgroundColor: '#fff',
                          borderRadius: '0.5rem',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}>
                          <BookOpen style={{color: '#d97706', height: '1.25rem', width: '1.25rem'}} />
                        </div>
                        <div>
                          <p style={{fontWeight: '600', color: '#111827'}}>Guías de Inversión</p>
                          <p style={{fontSize: '0.75rem', color: '#6b7280'}}>Aprende a invertir</p>
                        </div>
                      </div>
                    </button>
                    <button className="btn" style={{
                      width: '100%', 
                      textAlign: 'left', 
                      fontSize: '0.875rem', 
                      background: 'rgba(255, 255, 255, 0.7)', 
                      border: 'none', 
                      cursor: 'pointer',
                      padding: '0.75rem',
                      borderRadius: '0.5rem',
                      backdropFilter: 'blur(10px)'
                    }}>
                      <div style={{display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
                        <div style={{
                          width: '2rem',
                          height: '2rem',
                          backgroundColor: '#fff',
                          borderRadius: '0.5rem',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}>
                          <Video style={{color: '#d97706', height: '1.25rem', width: '1.25rem'}} />
                        </div>
                        <div>
                          <p style={{fontWeight: '600', color: '#111827'}}>Webinars Gratuitos</p>
                          <p style={{fontSize: '0.75rem', color: '#6b7280'}}>Eventos en vivo</p>
                        </div>
                      </div>
                    </button>
                    <button className="btn" style={{
                      width: '100%', 
                      textAlign: 'left', 
                      fontSize: '0.875rem', 
                      background: 'rgba(255, 255, 255, 0.7)', 
                      border: 'none', 
                      cursor: 'pointer',
                      padding: '0.75rem',
                      borderRadius: '0.5rem',
                      backdropFilter: 'blur(10px)'
                    }}>
                      <div style={{display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
                        <div style={{
                          width: '2rem',
                          height: '2rem',
                          backgroundColor: '#fff',
                          borderRadius: '0.5rem',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}>
                          <Calculator style={{color: '#d97706', height: '1.25rem', width: '1.25rem'}} />
                        </div>
                        <div>
                          <p style={{fontWeight: '600', color: '#111827'}}>Calculadoras</p>
                          <p style={{fontSize: '0.75rem', color: '#6b7280'}}>Herramientas útiles</p>
                        </div>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Soporte */}
                <div 
                  className={`card ${mounted ? 'scale-in' : ''}`}
                  style={{
                    background: 'linear-gradient(135deg, #1f2937 0%, #000000 100%)',
                    color: 'white',
                    borderRadius: '1rem',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.3)',
                    padding: '1.5rem',
                    position: 'relative',
                    overflow: 'hidden',
                    animationDelay: '1.1s',
                    opacity: 0,
                    ...(mounted && {opacity: 1})
                  }}
                >
                  <div style={{
                    position: 'absolute',
                    top: '-50%',
                    right: '-50%',
                    width: '200%',
                    height: '200%',
                    background: 'radial-gradient(circle, rgba(251, 191, 36, 0.1) 0%, transparent 70%)',
                    pointerEvents: 'none'
                  }}></div>
                  <div style={{position: 'relative', zIndex: 1}}>
                    <h3 style={{fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.5rem'}}>¿Necesitas Ayuda?</h3>
                    <p style={{color: '#d1d5db', fontSize: '0.875rem', marginBottom: '1rem'}}>Nuestro equipo está disponible 24/7</p>
                    <button className="btn" style={{
                      background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
                      color: '#000',
                      padding: '0.75rem 1rem',
                      borderRadius: '0.75rem',
                      fontWeight: '600',
                      border: 'none',
                      cursor: 'pointer',
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem',
                      boxShadow: '0 4px 6px -1px rgba(251, 191, 36, 0.3)'
                    }}>
                      <Headphones style={{height: '1.25rem', width: '1.25rem'}} />
                      Contactar Soporte
                    </button>
                    <div style={{marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #374151'}}>
                      <p style={{fontSize: '0.75rem', color: '#9ca3af', marginBottom: '0.5rem'}}>Línea Directa</p>
                      <p style={{fontSize: '1.125rem', fontWeight: 'bold', color: '#fbbf24'}}>01-800-FINANZAS</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;