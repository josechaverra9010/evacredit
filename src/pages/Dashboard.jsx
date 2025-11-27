import React, { useState, useEffect } from 'react';
import { Plus, CreditCard as CreditCardIcon, TrendingUp, Wallet, Star, Inbox, PieChart, PlusCircle, BookOpen, Video, Calculator, Headphones, ArrowUpRight, ArrowRight, CheckCircle, Clock, XCircle, User, Banknote, Users, Briefcase, Home } from 'lucide-react';

// ==================== UTILIDADES ====================
const useAnimations = () => {
 const [mounted, setMounted] = useState(false);

 useEffect(() => {
 setTimeout(() => setMounted(true), 50);
 }, []);

  return mounted;
};

const formatCurrency = (amount) => {
  // Aseguramos que el monto sea un número para el formato
  const numericAmount = typeof amount === 'number' ? amount : parseFloat(amount) || 0;
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0
  }).format(numericAmount);
};

const formatDate = (dateString) => {
  try {
    return new Date(dateString).toLocaleDateString('es-CO');
  } catch {
    return dateString; // Devuelve la cadena original si es inválida
  }
};

// ==================== ESTILOS GLOBALES ====================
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
  // El backend usa 'aprobado', 'pendiente', 'rechazado'
  switch(estado) {
    case 'aprobado': return {...base, backgroundColor: '#d1fae5', color: '#065f46'};
    case 'desembolsado': return {...base, backgroundColor: '#d1fae5', color: '#065f46'};
    case 'pendiente': return {...base, backgroundColor: '#fef3c7', color: '#92400e'};
    case 'rechazado': return {...base, backgroundColor: '#fee2e2', color: '#991b1b'};
    default: return {...base, backgroundColor: '#dbeafe', color: '#1e40af'};
  }
};

const getEstadoIcon = (estado) => {
  const style = {height: '1rem', width: '1rem'};
  switch(estado) {
    case 'aprobado':
    case 'desembolsado': return <CheckCircle style={style} />;
    case 'pendiente': return <Clock style={style} />;
    case 'rechazado': return <XCircle style={style} />;
    default: return null;
  }
};

// ==================== COMPONENTES ====================

// Header Principal
const Header = ({ userData, mounted }) => (
  <header style={{
    background: 'linear-gradient(135deg, #000000 0%, #1f2937 50%, #000000 100%)',
    color: 'white',
    padding: '3rem 0',
    position: 'relative',
    overflow: 'hidden'
  }}
  className={mounted ? 'slide-down' : ''}
  >
    <div style={{position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'radial-gradient(circle at 20% 50%, rgba(251, 191, 36, 0.1) 0%, transparent 50%)', pointerEvents: 'none'}}></div>
    <div style={{maxWidth: '80rem', margin: '0 auto', padding: '0 1rem', position: 'relative'}}>
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem'}}>
        <div>
          <h1 style={{
            fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '0.5rem',
            background: 'linear-gradient(to right, #ffffff, #fbbf24)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'
          }}>
            Bienvenido, <span style={{color: '#fbbf24'}}>{userData.name}</span>
          </h1>
          <p style={{color: '#9ca3af', fontSize: '1rem'}}>Aquí está un resumen de tus finanzas</p>
        </div>
        <div style={{display: 'flex', gap: '1rem', flexWrap: 'wrap'}}>
          <button className="btn" style={{
            background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
            color: '#000', padding: '0.75rem 1.5rem', borderRadius: '0.75rem',
            fontWeight: '600', border: 'none', cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: '0.5rem',
            boxShadow: '0 4px 6px -1px rgba(251, 191, 36, 0.3)'
          }}>
            <Plus style={{height: '1.25rem', width: '1.25rem'}} />
            Nuevo Crédito
          </button>
          <button className="btn" style={{
            backgroundColor: 'white', color: '#000', padding: '0.75rem 1.5rem',
            borderRadius: '0.75rem', fontWeight: '600', border: '2px solid transparent',
            cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
          }}>
            <TrendingUp style={{height: '1.25rem', width: '1.25rem'}} />
            Nueva Inversión
          </button>
        </div>
      </div>
    </div>
  </header>
);

// Tarjeta de Estadística
const StatCard = ({ icon, label, value, subtext, bgGradient, mounted, delay }) => (
  <div className={`card stat-card ${mounted ? 'scale-in' : ''}`}
    style={{
      backgroundColor: 'white', borderRadius: '1rem',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      padding: '1.5rem', border: '1px solid #f3f4f6',
      animationDelay: delay, opacity: 0, ...(mounted && {opacity: 1})
    }}
  >
    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem'}}>
      <div className="icon-wrapper" style={{
        width: '3.5rem', height: '3.5rem', background: bgGradient,
        borderRadius: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center'
      }}>
        {icon}
      </div>
      <span style={{fontSize: '0.75rem', color: '#6b7280', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em'}}>{label}</span>
    </div>
    <div style={{fontSize: '1.75rem', fontWeight: 'bold', marginBottom: '0.25rem', color: '#111827'}}>{value}</div>
    <div style={{fontSize: '0.875rem', color: '#6b7280'}}>{subtext}</div>
  </div>
);

// Resumen de Estadísticas
const StatsSection = ({ userData, mounted }) => (
  <section style={{padding: '2rem 0'}}>
    <div style={{maxWidth: '80rem', margin: '0 auto', padding: '0 1rem'}}>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem'}}>
        <StatCard
          icon={<CreditCardIcon style={{color: '#dc2626', height: '1.75rem', width: '1.75rem'}} />}
          label="Créditos"
          value={formatCurrency(userData.totalCreditos)}
          subtext={`${userData.creditos.length} activos`}
          bgGradient="linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)"
          mounted={mounted}
          delay="0.1s"
        />
        <StatCard
          icon={<TrendingUp style={{color: '#059669', height: '1.75rem', width: '1.75rem'}} />}
          label="Inversiones"
          value={formatCurrency(userData.totalInversiones)}
          subtext={`+${userData.inversiones.length} productos`}
          bgGradient="linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)"
          mounted={mounted}
          delay="0.2s"
        />
        <StatCard
          icon={<Wallet style={{color: '#d97706', height: '1.75rem', width: '1.75rem'}} />}
          label="Balance Neto"
          value={formatCurrency(userData.totalInversiones - userData.totalCreditos)}
          subtext="Crédito vs. Inversión"
          bgGradient="linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)"
          mounted={mounted}
          delay="0.3s"
        />
        <StatCard
          icon={<Star style={{color: '#2563eb', height: '1.75rem', width: '1.75rem', fill: '#2563eb'}} />}
          label="Score Crediticio"
          value={userData.score}
          subtext={userData.score > 700 ? "Excelente" : userData.score > 600 ? "Bueno" : "Mejorable"}
          bgGradient="linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)"
          mounted={mounted}
          delay="0.4s"
        />
      </div>
    </div>
  </section>
);

// Tarjeta de Crédito
const CreditCard = ({ credito, index, mounted }) => (
  <div key={credito.id} className="card" style={{
    border: '1px solid #e5e7eb', borderRadius: '0.75rem', padding: '1.5rem',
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
        <p style={{fontWeight: 'bold', color: '#111827', fontSize: '1rem'}}>{parseFloat(credito.tasa_interes).toFixed(2)}%</p>
      </div>
    </div>
    <div style={{display: 'flex', gap: '1rem', paddingTop: '0.75rem', borderTop: '1px solid #e5e7eb'}}>
      <button className="link-btn" style={{
        color: '#d97706', fontWeight: '600', fontSize: '0.875rem',
        background: 'none', border: 'none', cursor: 'pointer',
        display: 'flex', alignItems: 'center', gap: '0.25rem'
      }}>
        Ver Detalles
        <ArrowRight style={{height: '1rem', width: '1rem'}} />
      </button>
      {(credito.estado === 'aprobado' || credito.estado === 'desembolsado') && (
        <button className="link-btn" style={{
          color: '#2563eb', fontWeight: '600', fontSize: '0.875rem',
          background: 'none', border: 'none', cursor: 'pointer',
          display: 'flex', alignItems: 'center', gap: '0.25rem'
        }}>
          Ver Pagos
          <ArrowRight style={{height: '1rem', width: '1rem'}} />
        </button>
      )}
    </div>
  </div>
);

// Sección de Créditos
const CreditsSection = ({ userData, mounted }) => (
  <div className={`card ${mounted ? 'slide-up' : ''}`} style={{
    backgroundColor: 'white', borderRadius: '1rem',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    padding: '2rem', border: '1px solid #f3f4f6',
    animationDelay: '0.5s', opacity: 0, ...(mounted && {opacity: 1})
  }}>
    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem'}}>
      <h2 style={{fontSize: '1.5rem', fontWeight: 'bold', color: '#111827', display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
        <CreditCardIcon style={{height: '1.75rem', width: '1.75rem', color: '#dc2626'}} />
        Mis Créditos
      </h2>
      <button className="link-btn" style={{
        color: '#d97706', fontWeight: '600', background: 'none', border: 'none',
        cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem'
      }}>
        <PlusCircle style={{height: '1.125rem', width: '1.125rem'}} />
        Solicitar Nuevo
      </button>
      
    </div>
    {userData.creditos.length === 0 ? (
      <EmptyState icon={Inbox} title="No tienes solicitudes de crédito recientes" buttonText="Explorar Créditos" />
    ) : (
      <div style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
        {userData.creditos.map((credito, index) => (
          <CreditCard key={credito.id} credito={credito} index={index} mounted={mounted} />
        ))}
      </div>
    )}
  </div>
);

// Tarjeta de Inversión
const InvestmentCard = ({ inversion, index, mounted }) => {
  // Cálculo de valor actual si es nulo
  const rentabilidadActual = inversion.rentabilidad_actual || 0; 
  const valorTotal = inversion.monto_invertido + rentabilidadActual;
  
  return (
    <div key={inversion.id} className="card" style={{
      border: '1px solid #e5e7eb', borderRadius: '0.75rem', padding: '1.5rem',
      background: 'linear-gradient(to right, #ffffff 0%, #fafafa 100%)',
      animationDelay: `${0.8 + index * 0.1}s`
    }}>
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem'}}>
        <div>
          <h3 style={{fontWeight: 'bold', fontSize: '1.125rem', color: '#111827', marginBottom: '0.25rem'}}>{inversion.producto_nombre}</h3>
          <p style={{fontSize: '0.875rem', color: '#6b7280'}}>Desde {formatDate(inversion.fecha_inversion)}</p>
        </div>
        <div style={{
          textAlign: 'right', padding: '0.5rem 1rem',
          background: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)', borderRadius: '0.75rem'
        }}>
          <p style={{color: '#059669', fontWeight: 'bold', fontSize: '1.125rem', display: 'flex', alignItems: 'center', gap: '0.25rem'}}>
            <ArrowUpRight style={{height: '1rem', width: '1rem'}} />
            +{parseFloat(inversion.rentabilidad_anual).toFixed(2)}%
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
          <p style={{fontWeight: 'bold', color: '#059669', fontSize: '1rem'}}>{formatCurrency(rentabilidadActual)}</p>
        </div>
        <div style={{padding: '0.75rem', backgroundColor: '#f9fafb', borderRadius: '0.5rem'}}>
          <p style={{color: '#6b7280', marginBottom: '0.25rem', fontWeight: '500'}}>Valor Total</p>
          <p style={{fontWeight: 'bold', color: '#111827', fontSize: '1rem'}}>
            {formatCurrency(valorTotal)}
          </p>
        </div>
      </div>
      <div style={{paddingTop: '0.75rem', borderTop: '1px solid #e5e7eb'}}>
        <button className="link-btn" style={{
          color: '#d97706', fontWeight: '600', fontSize: '0.875rem',
          background: 'none', border: 'none', cursor: 'pointer',
          display: 'flex', alignItems: 'center', gap: '0.25rem'
        }}>
          Ver Detalles
          <ArrowRight style={{height: '1rem', width: '1rem'}} />
        </button>
      </div>
    </div>
  );
};

// Sección de Inversiones
const InvestmentsSection = ({ userData, mounted }) => (
  <div className={`card ${mounted ? 'slide-up' : ''}`} style={{
    backgroundColor: 'white', borderRadius: '1rem',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    padding: '2rem', border: '1px solid #f3f4f6',
    animationDelay: '0.7s', opacity: 0, ...(mounted && {opacity: 1})
  }}>
    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem'}}>
      <h2 style={{fontSize: '1.5rem', fontWeight: 'bold', color: '#111827', display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
        <TrendingUp style={{height: '1.75rem', width: '1.75rem', color: '#059669'}} />
        Mis Inversiones
      </h2>
      <button className="link-btn" style={{
        color: '#d97706', fontWeight: '600', background: 'none', border: 'none',
        cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem'
      }}>
        <PlusCircle style={{height: '1.125rem', width: '1.125rem'}} />
        Nueva Inversión
      </button>
    </div>
    {userData.inversiones.length === 0 ? (
      <EmptyState icon={PieChart} title="No tienes inversiones activas" buttonText="Comenzar a Invertir" />
    ) : (
      <div style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
        {userData.inversiones.map((inversion, index) => (
          <InvestmentCard key={inversion.id} inversion={inversion} index={index} mounted={mounted} />
        ))}
        
      </div>
    )}
  </div>
);

// Estado Vacío
const EmptyState = ({ icon: Icon, title, buttonText }) => (
  <div style={{textAlign: 'center', padding: '3rem 0'}}>
    <div style={{
      width: '5rem', height: '5rem', margin: '0 auto 1.5rem',
      background: 'linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%)',
      borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center'
    }}>
      <Icon style={{height: '2.5rem', width: '2.5rem', color: '#9ca3af'}} />
    </div>
    <p style={{color: '#6b7280', marginBottom: '1.5rem', fontSize: '1.125rem', fontWeight: '500'}}>{title}</p>
    <button className="btn" style={{
      background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
      color: '#000', padding: '0.75rem 2rem', borderRadius: '0.75rem',
      fontWeight: '600', border: 'none', cursor: 'pointer',
      boxShadow: '0 4px 6px -1px rgba(251, 191, 36, 0.3)'
    }}>
      {buttonText}
    </button>
    
  </div>
);

// Botón de Acción Rápida
const QuickActionButton = ({ icon: Icon, title, subtitle, bgColor }) => (
  <button className="btn" style={{
    width: '100%', textAlign: 'left', padding: '1rem',
    backgroundColor: bgColor, borderRadius: '0.75rem', border: 'none', cursor: 'pointer'
  }}>
    <div style={{display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
      <div style={{
        width: '2.5rem', height: '2.5rem',
        background: bgColor === '#fef3c7' 
          ? 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)'
          : 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
        borderRadius: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
      }}>
        <Icon style={{color: bgColor === '#fef3c7' ? '#000' : '#fff', height: '1.5rem', width: '1.5rem'}} />
      </div>
      <div>
        <p style={{fontWeight: '600', color: '#111827'}}>{title}</p>
        <p style={{fontSize: '0.75rem', color: '#6b7280'}}>{subtitle}</p>
      </div>
    </div>
  </button>
);

// Sección de Acciones Rápidas
const QuickActionsSection = ({ mounted }) => (
  <div className={`card ${mounted ? 'scale-in' : ''}`} style={{
    backgroundColor: 'white', borderRadius: '1rem',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    padding: '1.5rem', border: '1px solid #f3f4f6',
    animationDelay: '0.9s', opacity: 0, ...(mounted && {opacity: 1})
  }}>
    <h3 style={{fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem', color: '#111827'}}>Acciones Rápidas</h3>
    <div style={{display: 'flex', flexDirection: 'column', gap: '0.75rem'}}>
      <QuickActionButton
        icon={PlusCircle}
        title="Solicitar Crédito"
        subtitle="Rápido y fácil"
        bgColor="#fef3c7"
      />
      <QuickActionButton
        icon={TrendingUp}
        title="Nueva Inversión"
        subtitle="Haz crecer tu dinero"
        bgColor="#d1fae5"
      />
    </div>
  </div>
);

// Botón de Recurso Educativo
const ResourceButton = ({ icon: Icon, title, subtitle }) => (
  <button className="btn" style={{
    width: '100%', textAlign: 'left', fontSize: '0.875rem',
    background: 'rgba(255, 255, 255, 0.7)', border: 'none', cursor: 'pointer',
    padding: '0.75rem', borderRadius: '0.5rem', backdropFilter: 'blur(10px)'
  }}>
    <div style={{display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
      <div style={{
        width: '2rem', height: '2rem', backgroundColor: '#fff',
        borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center'
      }}>
        <Icon style={{color: '#d97706', height: '1.25rem', width: '1.25rem'}} />
      </div>
        <div>
          <p style={{fontWeight: '600', color: '#111827'}}>{title}</p>
          <p style={{fontSize: '0.75rem', color: '#6b7280'}}>{subtitle}</p>
        </div>
    </div>
  </button>
);

// Sección de Recursos Educativos
const EducationalResourcesSection = ({ mounted }) => (
  <div className={`card ${mounted ? 'scale-in' : ''}`} style={{
    background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
    borderRadius: '1rem', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    padding: '1.5rem', border: '1px solid #fde68a',
    animationDelay: '1s', opacity: 0, ...(mounted && {opacity: 1})
  }}>
    <h3 style={{fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem', color: '#111827'}}>Recursos Educativos</h3>
    <div style={{display: 'flex', flexDirection: 'column', gap: '0.75rem'}}>
      <ResourceButton icon={BookOpen} title="Guías de Inversión" subtitle="Aprende a invertir" />
      <ResourceButton icon={Video} title="Webinars Gratuitos" subtitle="Eventos en vivo" />
      <ResourceButton icon={Calculator} title="Calculadoras" subtitle="Herramientas útiles" />
    </div>
  </div>
);

// Sección de Soporte
const SupportSection = ({ mounted }) => (
  <div className={`card ${mounted ? 'scale-in' : ''}`} style={{
    background: 'linear-gradient(135deg, #1f2937 0%, #000000 100%)',
    color: 'white', borderRadius: '1rem',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.3)',
    padding: '1.5rem', position: 'relative', overflow: 'hidden',
    animationDelay: '1.1s', opacity: 0, ...(mounted && {opacity: 1})
  }}>
    <div style={{
      position: 'absolute', top: '-50%', right: '-50%',
      width: '200%', height: '200%',
      background: 'radial-gradient(circle, rgba(251, 191, 36, 0.1) 0%, transparent 70%)',
      pointerEvents: 'none'
    }}></div>
    <div style={{position: 'relative', zIndex: 1}}>
      <h3 style={{fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.5rem'}}>¿Necesitas Ayuda?</h3>
      <p style={{color: '#d1d5db', fontSize: '0.875rem', marginBottom: '1rem'}}>Nuestro equipo está disponible 24/7</p>
      <button className="btn" style={{
        background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
        color: '#000', padding: '0.75rem 1rem', borderRadius: '0.75rem',
        fontWeight: '600', border: 'none', cursor: 'pointer', width: '100%',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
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
);

// Sección Sidebar de Utilidades (Antes SidebarSection)
const UtilitySidebarSection = ({ mounted }) => (
  <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '2rem'}}>
    <QuickActionsSection mounted={mounted} />
    <EducationalResourcesSection mounted={mounted} />
    <SupportSection mounted={mounted} />
  </div>
);

// Tarjeta de Perfil para Sidebar
const ProfileCard = ({ icon: Icon, title, content, buttonText, mounted, delay }) => (
  <div className={`card ${mounted ? 'scale-in' : ''}`} style={{
    backgroundColor: 'white', borderRadius: '1rem',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    padding: '1rem', border: '1px solid #f3f4f6', // Menor padding para el sidebar
    animationDelay: delay, opacity: 0, ...(mounted && {opacity: 1}),
    display: 'flex', flexDirection: 'column', height: '100%' // Asegura que se estire
  }}>
    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', flexShrink: 0}}>
      <h3 style={{fontSize: '1rem', fontWeight: 'bold', color: '#111827', display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
        <Icon style={{height: '1.25rem', width: '1.25rem', color: '#1e40af'}} />
        {title}
      </h3>
    </div>
    <div style={{fontSize: '0.875rem', color: '#4b5563', lineHeight: '1.5', marginBottom: '1rem', flexGrow: 1}}>
      {content}
    </div>
    <div style={{flexShrink: 0}}>
      <button className="link-btn" style={{
        color: '#2563eb', fontWeight: '600', background: 'none', border: 'none',
        cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.8rem'
      }}>
        {buttonText}
        <ArrowRight style={{height: '0.9rem', width: '0.9rem'}} />
      </button>
    </div>
  </div>
);

// NUEVO: Sidebar de Configuración de Perfil (antes ProfileConfigurationSection)
const ProfileSidebar = ({ mounted }) => (
  <aside className={`card ${mounted ? 'slide-up' : ''}`} style={{
    display: 'flex', 
    flexDirection: 'column', 
    gap: '1rem', 
    position: 'sticky', 
    top: '2rem', // Fija la barra lateral al hacer scroll
    height: 'fit-content' // Ocupa solo el alto de su contenido
  }}>
    <h2 style={{fontSize: '1.25rem', fontWeight: 'bold', color: '#111827', padding: '0 0.5rem'}}>
      <User style={{height: '1.5rem', width: '1.5rem', color: '#1e40af', marginRight: '0.5rem'}} />
      Mi Perfil
    </h2>
    <div style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
      <ProfileCard
        icon={User}
        title="Información Personal"
        content={
          <>
            <p><strong>Email:</strong> usuario@ejemplo.com</p>
            <p><strong>Teléfono:</strong> +57 300 *** **54</p>
            <p><strong>Dirección:</strong> Carrera 10 # 25-50...</p>
          </>
        }
        buttonText="Editar Datos"
        mounted={mounted}
        delay="1.2s"
      />
      <ProfileCard
        icon={Banknote}
        title="Información Bancaria"
        content={
          <>
            <p><strong>Banco:</strong> Finanzas S.A.</p>
            <p><strong>Tipo:</strong> Ahorros</p>
            <p><strong>Cuenta:</strong> **** **** **1234</p>
          </>
        }
        buttonText="Gestionar Cuentas"
        mounted={mounted}
        delay="1.3s"
      />
      <ProfileCard
        icon={Users}
        title="Referencias (Personales y Familiares)"
        content={
          <>
            <p><strong>Personal:</strong> Luisa Fernández</p>
            <p><strong>Familiar:</strong> Juan Pérez</p>
            <p><strong>Estado:</strong> Verificadas (2/2)</p>
          </>
        }
        buttonText="Actualizar Referencias"
        mounted={mounted}
        delay="1.4s"
      />
      <ProfileCard
        icon={Briefcase}
        title="Información Laboral"
        content={
          <>
            <p><strong>Empresa:</strong> Tech Solutions Ltda.</p>
            <p><strong>Cargo:</strong> Gerente de Proyectos</p>
            <p><strong>Antigüedad:</strong> 5 años</p>
          </>
        }
        buttonText="Ver Documentos"
        mounted={mounted}
        delay="1.5s"
      />
    </div>
  </aside>
);


// Sección Principal de Contenido
const MainContentSection = ({ userData, mounted }) => (
  <section style={{padding: '2rem 0', paddingBottom: '4rem'}}>
    <div style={{maxWidth: '80rem', margin: '0 auto', padding: '0 1rem'}}>
      {/* CONTENEDOR PRINCIPAL CON LAYOUT DE BARRA LATERAL (280px + 1fr) */}
      <div style={{display: 'grid', gridTemplateColumns: '280px 1fr', gap: '2rem'}}>
        
        {/* COLUMNA IZQUIERDA: BARRA LATERAL DE PERFIL */}
        <ProfileSidebar mounted={mounted} /> 
        
        {/* COLUMNA DERECHA: CONTENIDO PRINCIPAL */}
        <div>
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem'}}>
            <CreditsSection userData={userData} mounted={mounted} />
            <InvestmentsSection userData={userData} mounted={mounted} />
          </div>
          {/* La sección de utilidades ahora se ubica debajo de Créditos/Inversiones en la columna derecha */}
          <UtilitySidebarSection mounted={mounted} /> 
        </div>
      </div>
    </div>
  </section>
);

// Estilos Globales (sin cambios)
const GlobalStyles = () => (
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
);

// Pantalla de Carga (sin cambios)
const LoadingScreen = () => (
  <div style={{
    minHeight: '100vh', backgroundColor: '#f9fafb',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
  }}>
    <GlobalStyles />
    <div style={{textAlign: 'center'}}>
      <div style={{
        animation: 'spin 1s linear infinite',
        borderRadius: '9999px', height: '3rem', width: '3rem',
        border: '3px solid #f3f4f6', borderTopColor: '#d97706',
        margin: '0 auto', boxShadow: '0 4px 6px -1px rgba(217, 119, 6, 0.1)'
      }}></div>
      <p style={{
        marginTop: '1.5rem', color: '#4b5563', fontWeight: '500',
        animation: 'pulse 2s ease-in-out infinite'
      }}>
        Cargando dashboard...
      </p>
    </div>
  </div>
);

// ==================== COMPONENTE PRINCIPAL (INTEGRACIÓN) ====================
// Aceptamos 'usuario' como propiedad.
const Dashboard = ({ usuario  }) => {
  // Utilizamos el ID proporcionado o el ID de fallback '1' si no se recibe
  if (!usuario || !usuario.id) return null;

  const userId = usuario.id; 
  // Usamos usuario.nombre si existe, sino un string vacío, para la dependencia.
  const userNameProp = usuario.nombre || ''; 

  const BASE_URL = 'http://localhost:8000'; // URL base del servidor Flask

  const [userData, setUserData] = useState({
    name: 'Cargando...', 
    creditos: [],
    inversiones: [],
    totalCreditos: 0,
    totalInversiones: 0,
    score: 0 
  });
  const [loading, setLoading] = useState(true);
  const mounted = useAnimations();

  useEffect(() => {
    const fetchData = async () => {
      if (!userId) {
        console.error("Error: userId no está definido.");
        setLoading(false);
        return;
      }
      try {
        // Simulación de una pequeña espera para la animación de carga
        await new Promise(resolve => setTimeout(resolve, 500)); 
        
        // 1. Llamada al endpoint principal del dashboard, usando el ID dinámico
        const dashboardResponse = await fetch(`${BASE_URL}/api/dashboard/${userId}`);
        
        if (!dashboardResponse.ok) {
          throw new Error(`Error al obtener datos del dashboard: ${dashboardResponse.status}`);
        }

        const data = await dashboardResponse.json();
        
        // CORRECCIÓN: Usamos 'usuario.nombre' para obtener el nombre del usuario logueado.
        const userName = usuario.nombre || "Usuario"; 

        // 2. Actualizar el estado con los datos del backend
        setUserData({
          ...data,
          name: userName, // <--- Aquí se establece el nombre del usuario logueado
          // Aseguramos que los totales sean numéricos para el cálculo del balance
          totalCreditos: parseFloat(data.totalCreditos) || 0,
          totalInversiones: parseFloat(data.totalInversiones) || 0,
          score: parseInt(data.score) || 0,
        });

        setLoading(false);

      } catch (error) {
        console.error('Error al obtener datos del dashboard:', error);
        setUserData(prev => ({
            ...prev, 
            name: usuario.nombre || 'Error de Carga', // Mantenemos el nombre si es posible, o error
            totalCreditos: 0, 
            totalInversiones: 0, 
            score: 0,
            creditos: [],
            inversiones: []
        })); 
        setLoading(false);
      }
    };

    fetchData();
  }, [userId, userNameProp]); // Dependencia en userId y userNameProp para que se ejecute si cambian

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <div style={{
      minHeight: '100vh', backgroundColor: '#f9fafb',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      <GlobalStyles />
      <Header userData={userData} mounted={mounted} />
      <StatsSection userData={userData} mounted={mounted} />
      <MainContentSection userData={userData} mounted={mounted} />
    </div>
  );
};

export default Dashboard;