import React, { useState, useEffect } from 'react';
import { 
  User, Banknote, Users, Briefcase, FileText, Settings, Key, LogOut, ArrowRight, Upload, Trash2, 
  Clock, CheckCircle, XCircle, Home, Mail, Phone, MapPin, Lock, Aperture
} from 'lucide-react';

// ==================== PALETA DE COLORES DORADA ====================
const Colors = {
  Primary: '#a16207',       // Marrón/Dorado Oscuro (Reemplaza el Azul Oscuro)
  Secondary: '#d97706',     // Ámbar/Naranja Oscuro (Reemplaza el Azul Medio)
  AccentLight: '#fcd34d',   // Amarillo Brillante (Para botones/foco)
  BgLight: '#fffbeb',       // Beige/Amarillo Claro (Para fondos claros/hover en nav)
  BgDark: '#b45309',        // Dorado Intenso para gradiente
  TextDark: '#451a03',      // Marrón Oscuro para texto
  TextMuted: '#78716c',     // Gris Cálido
  Border: '#f59e0b',        // Ámbar para bordes sutiles
  Success: '#059669',       // Verde (se mantiene para estados positivos)
  Danger: '#dc2626',        // Rojo (se mantiene para estados negativos)
};

// ==================== UTILIDADES ====================
const useAnimations = () => {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setTimeout(() => setMounted(true), 50);
  }, []);
  return mounted;
};

// Estilos globales de animación y base
const GlobalStyles = () => (
  <style>
    {`
      @keyframes spin { to { transform: rotate(360deg); } }
      @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
      @keyframes slideUp { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
      @keyframes scaleIn { from { opacity: 0; transform: scale(0.98); } to { opacity: 1; transform: scale(1); } }
      @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }\
      
      .card {
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      }
      
      .card:hover {
        transform: translateY(-2px);
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.05);
      }
      
      .slide-up { animation: slideUp 0.6s ease-out forwards; }
      .scale-in { animation: scaleIn 0.5s ease-out forwards; }
      
      .link-btn {
        position: relative;
        transition: all 0.3s ease;
      }
      
      .link-btn:hover {
        transform: translateX(4px);
        color: ${Colors.Secondary};
      }
      
      /* =================== ESTILOS CRÍTICOS DEL MODAL =================== */
      .modal-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.7);
        z-index: 9999;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
      }
      
      .modal-content {
        background: white;
        border-radius: 1rem;
        padding: 2rem;
        width: 100%;
        max-width: 600px;
        max-height: 85vh;
        overflow-y: auto;
        box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
        animation: slideUp 0.3s ease-out forwards;
        position: relative;
      }
      
      .input-field {
        width: 100%;
        padding: 0.75rem;
        border: 1px solid #d1d5db;
        border-radius: 0.5rem;
        font-size: 1rem;
        transition: border-color 0.3s;
      }
      
      .input-field:focus {
        border-color: ${Colors.Secondary};
        outline: none;
        box-shadow: 0 0 0 3px rgba(217, 119, 6, 0.3);
      }
      
      .btn-primary {
        background: linear-gradient(135deg, ${Colors.AccentLight} 0%, ${Colors.Secondary} 100%);
        color: ${Colors.TextDark};
        padding: 0.75rem 1.5rem;
        border-radius: 0.75rem;
        font-weight: 600;
        border: none;
        cursor: pointer;
        transition: all 0.3s;
      }
      
      .btn-primary:hover {
        background: ${Colors.Secondary};
        transform: translateY(-1px);
      }
    `}
  </style>
);

const LoadingScreen = () => (
  <div style={{ minHeight: '100vh', backgroundColor: '#f9fafb', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <GlobalStyles />
    <div style={{ textAlign: 'center' }}>
      <div style={{ animation: 'spin 1s linear infinite', borderRadius: '9999px', height: '3rem', width: '3rem', border: '3px solid #f3f4f6', borderTopColor: Colors.Secondary, margin: '0 auto' }}></div>
      <p style={{ marginTop: '1.5rem', color: '#4b5563', fontWeight: '500' }}>Cargando vista de perfil...</p>
    </div>
  </div>
);

// ==================== COMPONENTE: Avatar de Perfil ====================
const ProfileAvatar = ({ src, alt, size = '6rem' }) => (
  <div style={{
    width: size,
    height: size,
    borderRadius: '50%',
    backgroundColor: '#f3f4f6',
    border: `4px solid ${Colors.BgLight}`, // Borde claro
    overflow: 'hidden',
    boxShadow: '0 0 0 4px rgba(255, 255, 255, 0.3)',
    flexShrink: 0,
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  }}>
    {src ? (
      <img src={src} alt={alt} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
    ) : (
      <User style={{ height: '70%', width: '70%', color: '#9ca3af' }} />
    )}
    <button title="Cambiar foto de perfil" style={{
      position: 'absolute',
      bottom: '0',
      right: '0',
      background: Colors.AccentLight,
      border: 'none',
      borderRadius: '50%',
      padding: '0.25rem',
      cursor: 'pointer',
      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.2)'
    }}>
      <Aperture style={{ height: '1rem', width: '1rem', color: Colors.TextDark }} />
    </button>
  </div>
);

// ==================== DEFINICIÓN DE COMPONENTES AUXILIARES ====================

// Cabecera Principal de la Vista
const ProfileHeader = ({ name, avatarUrl, mounted }) => (
  <header style={{
    background: `linear-gradient(135deg, ${Colors.Primary} 0%, ${Colors.BgDark} 100%)`, 
    color: 'white',
    padding: '3rem 0',
    position: 'relative',
    overflow: 'hidden'
  }}
  className={mounted ? 'slide-up' : ''}
  >
    <div style={{maxWidth: '80rem', margin: '0 auto', padding: '0 1rem', position: 'relative', display: 'flex', alignItems: 'center', gap: '1.5rem'}}>
      
      <ProfileAvatar src={avatarUrl} alt={`Foto de ${name}`} size="6rem" />
      
      <div>
        <h1 style={{
          fontSize: '2.25rem', fontWeight: 'bold', marginBottom: '0.5rem',
          display: 'flex', alignItems: 'center', gap: '0.75rem'
        }}>
          Mi Perfil Financiero
        </h1>
        <p style={{color: '#fef3c7', fontSize: '1.125rem'}}>Bienvenido, **{name}**. Gestiona y actualiza tu información.</p> 
      </div>
    </div>
  </header>
);

// COMPONENTE MODAL REUTILIZABLE (Base) - No modificado
const Modal = ({ title, icon: Icon, children, onClose }) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #e5e7eb', paddingBottom: '1rem', marginBottom: '1.5rem', flexShrink: 0}}>
          <h2 style={{fontSize: '1.5rem', fontWeight: 'bold', color: '#111827', display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
            <Icon style={{height: '1.75rem', width: '1.75rem', color: Colors.Secondary}} />
            {title}
          </h2>
          <button onClick={onClose} style={{background: 'none', border: 'none', cursor: 'pointer', color: '#9ca3af', padding: '0.5rem', flexShrink: 0}}>
            <XCircle style={{height: '1.5rem', width: '1.5rem'}} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};

// Tarjeta de Información Detallada (Reusable) - No modificado
const ProfileInfoCard = ({ icon: Icon, title, content, buttonText, mounted, delay, onAction }) => (
  <div className={`card scale-in`} style={{
    backgroundColor: 'white', borderRadius: '1rem',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    padding: '2rem', border: '1px solid #e5e7eb',
    animationDelay: delay, opacity: 0, ...(mounted && {opacity: 1}),
    display: 'flex', flexDirection: 'column', height: '100%' 
  }}>
    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', flexShrink: 0}}>
      <h3 style={{fontSize: '1.5rem', fontWeight: 'bold', color: '#111827', display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
        <Icon style={{height: '1.75rem', width: '1.75rem', color: Colors.Secondary}} />
        {title}
      </h3>
    </div>
    <div style={{fontSize: '1rem', color: '#4b5563', lineHeight: '1.75', marginBottom: '1.5rem', flexGrow: 1}}>
      {content}
    </div>
    <div style={{flexShrink: 0, borderTop: '1px solid #f3f4f6', paddingTop: '1rem'}}>
      <button onClick={onAction} className="link-btn" style={{
        color: Colors.Secondary,
        fontWeight: '600', background: 'none', border: 'none',
        cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1rem'
      }}>
        {buttonText}
        <ArrowRight style={{height: '1rem', width: '1rem'}} />
      </button>
    </div>
  </div>
);

// Sección de Gestión de Documentos - No modificado
const DocumentManagementSection = ({ profileData, mounted, onAction }) => {
  const getDocumentStatus = (doc) => {
    switch(doc.estado) {
      case 'aprobado': return { icon: CheckCircle, color: Colors.Success, bg: '#d1fae5', text: 'Verificado' };
      case 'pendiente': return { icon: Clock, color: Colors.Secondary, bg: '#fef3c7', text: 'En Revisión' };
      case 'rechazado': return { icon: XCircle, color: Colors.Danger, bg: '#fee2e2', text: 'Rechazado' };
      default: return { icon: Clock, color: '#9ca3af', bg: '#f9fafb', text: 'Pendiente' };
    }
  };

  return (
    <div className={`card scale-in`} style={{
      backgroundColor: 'white', borderRadius: '1rem',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      padding: '2rem', border: '1px solid #e5e7eb',
      animationDelay: '0.8s', opacity: 0, ...(mounted && {opacity: 1})
    }}>
      <h3 style={{fontSize: '1.5rem', fontWeight: 'bold', color: '#111827', display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem'}}>
        <FileText style={{height: '1.75rem', width: '1.75rem', color: Colors.Primary}} />
        Documentación Legal y Laboral
      </h3>
      <div style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
        {profileData.documentos.map((doc, index) => {
          const status = getDocumentStatus(doc);
          return (
            <div key={index} style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '1rem', border: '1px solid #f3f4f6', borderRadius: '0.75rem',
              backgroundColor: status.bg
            }}>
              <div style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
                <FileText style={{height: '1.5rem', width: '1.5rem', color: status.color}} />
                <div>
                  <p style={{fontWeight: '600', color: '#111827'}}>{doc.nombre}</p>
                  <p style={{fontSize: '0.875rem', color: '#6b7280'}}>Subido: {doc.fecha_subida}</p>
                </div>
              </div>
              <div style={{display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
                <span style={{
                  color: status.color, fontWeight: '600', fontSize: '0.875rem',
                  display: 'flex', alignItems: 'center', gap: '0.25rem'
                }}>
                  <status.icon style={{height: '1rem', width: '1rem'}} />
                  {status.text}
                </span>
                <button style={{background: 'none', border: 'none', cursor: 'pointer', color: '#6b7280'}}>
                  <Trash2 style={{height: '1.25rem', width: '1.25rem'}} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
      <button onClick={onAction} style={{
        background: `linear-gradient(135deg, ${Colors.Success} 0%, #047857 100%)`,
        color: 'white', padding: '0.75rem 1.5rem', borderRadius: '0.75rem',
        fontWeight: '600', border: 'none', cursor: 'pointer', marginTop: '1.5rem',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
        width: '100%', boxShadow: '0 4px 6px -1px rgba(5, 150, 105, 0.3)'
      }}>
        <Upload style={{height: '1.25rem', width: '1.25rem'}} />
        Subir Nuevo Documento
      </button>
    </div>
  );
};

// Navegación Sidebar de Perfil - No modificado
const ProfileSideNav = ({ activeSection, setActiveSection, mounted }) => {
  const navItems = [
    { id: 'personal', icon: User, label: 'Datos Personales' },
    { id: 'bank', icon: Banknote, label: 'Cuentas Bancarias' },
    { id: 'laboral', icon: Briefcase, label: 'Info. Laboral' },
    { id: 'refs', icon: Users, label: 'Referencias' },
    { id: 'docs', icon: FileText, label: 'Documentos' },
    { id: 'security', icon: Key, label: 'Seguridad' },
  ];

  return (
    <nav className={`card scale-in`} style={{
      display: 'flex', 
      flexDirection: 'column', 
      gap: '0.5rem', 
      position: 'sticky', 
      top: '2rem',
      height: 'fit-content',
      padding: '1.5rem',
      backgroundColor: 'white', 
      borderRadius: '1rem',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      border: '1px solid #e5e7eb',
      animationDelay: '0.3s', opacity: 0, ...(mounted && {opacity: 1})
    }}>
      <h3 style={{fontSize: '1.125rem', fontWeight: 'bold', marginBottom: '1rem', color: '#111827'}}>Navegación</h3>
      {navItems.map(item => (
        <button
          key={item.id}
          onClick={() => setActiveSection(item.id)}
          style={{
            background: item.id === activeSection ? Colors.BgLight : 'none', 
            color: item.id === activeSection ? Colors.Primary : '#4b5563', 
            padding: '0.75rem 1rem',
            borderRadius: '0.75rem',
            border: 'none',
            textAlign: 'left',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            display: 'flex', alignItems: 'center', gap: '0.75rem'
          }}
          className="link-btn"
        >
          <item.icon style={{height: '1.25rem', width: '1.25rem', color: item.id === activeSection ? Colors.Secondary : '#9ca3af'}} />
          {item.label}
        </button>
      ))}

      <div style={{borderTop: '1px solid #e5e7eb', marginTop: '1rem', paddingTop: '1rem'}}>
        <button style={{
          color: Colors.Danger, 
          padding: '0.75rem 1rem',
          borderRadius: '0.75rem',
          border: 'none',
          background: 'none',
          textAlign: 'left',
          fontWeight: '600',
          cursor: 'pointer',
          transition: 'all 0.2s ease',
          display: 'flex', alignItems: 'center', gap: '0.75rem'
        }} className="link-btn">
          <LogOut style={{height: '1.25rem', width: '1.25rem'}} />
          Cerrar Sesión
        </button>
      </div>
    </nav>
  );
};

// ==================== NUEVO COMPONENTE: Acciones Rápidas ====================
const QuickActionsSidebar = ({ mounted, setActiveModal }) => {
  const actions = [
    { label: 'Actualizar Datos', icon: User, modal: 'personal', color: Colors.Secondary },
    { label: 'Cambiar Contraseña', icon: Lock, modal: 'security', color: Colors.Danger },
    { label: 'Subir Documento', icon: Upload, modal: 'docs', color: Colors.Success },
    { label: 'Añadir Cuenta', icon: Banknote, modal: 'bank', color: Colors.Primary },
  ];

  return (
    <div className={`card scale-in`} style={{
      display: 'flex', 
      flexDirection: 'column', 
      gap: '0.5rem', 
      position: 'sticky', 
      top: '2rem',
      height: 'fit-content',
      padding: '1.5rem',
      backgroundColor: 'white', 
      borderRadius: '1rem',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      border: '1px solid #e5e7eb',
      animationDelay: '0.4s', opacity: 0, ...(mounted && {opacity: 1})
    }}>
      <h3 style={{fontSize: '1.125rem', fontWeight: 'bold', marginBottom: '0.5rem', color: Colors.TextDark}}>
        Acciones Rápidas
      </h3>
      <div style={{borderBottom: `1px solid #e5e7eb`, marginBottom: '0.5rem'}} />
      
      {actions.map((action, index) => (
        <button
          key={index}
          onClick={() => setActiveModal(action.modal)}
          style={{
            background: 'none',
            border: `1px solid ${Colors.BgLight}`,
            color: Colors.TextDark,
            padding: '0.75rem',
            borderRadius: '0.75rem',
            textAlign: 'center',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            display: 'flex', alignItems: 'center', gap: '0.75rem'
          }}
          className="link-btn"
        >
          <action.icon style={{height: '1.25rem', width: '1.25rem', color: action.color, flexShrink: 0}} />
          <span style={{fontSize: '0.9rem', flexGrow: 1, textAlign: 'left', color: Colors.Primary}}>{action.label}</span>
          <ArrowRight style={{height: '1rem', width: '1rem', color: Colors.TextMuted, flexShrink: 0}} />
        </button>
      ))}
    </div>
  );
};
// ==================== CONTENIDOS ESPECÍFICOS DE MODALES (Mantenidos) ====================

const EditPersonalDataModal = ({ data, onClose }) => (
  <Modal title="Editar Datos Personales" icon={User} onClose={onClose}>
    <form style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
      <label style={{fontWeight: '600', color: '#4b5563'}}>Nombre Completo</label>
      <input type="text" className="input-field" defaultValue={data.nombre_completo} />
      <label style={{fontWeight: '600', color: '#4b5563'}}>Email</label>
      <input type="email" className="input-field" defaultValue={data.email} />
      <label style={{fontWeight: '600', color: '#4b5563'}}>Teléfono</label>
      <input type="tel" className="input-field" defaultValue={data.telefono} />
      <label style={{fontWeight: '600', color: '#4b5563'}}>Dirección</label>
      <input type="text" className="input-field" defaultValue={data.direccion} />
      <button type="submit" className="btn-primary" style={{marginTop: '1.5rem'}}>Guardar Cambios</button>
    </form>
  </Modal>
);

const ManageBankAccountsModal = ({ data, onClose }) => (
  <Modal title="Gestionar Cuentas Bancarias" icon={Banknote} onClose={onClose}>
    <div style={{marginBottom: '1rem', padding: '1rem', backgroundColor: Colors.BgLight, border: `1px solid ${Colors.Border}`, borderRadius: '0.75rem'}}>
      <p style={{fontWeight: 'bold', marginBottom: '0.5rem', color: Colors.Primary}}>Cuenta Principal Actual</p>
      <p>{data.banco} ({data.tipo_cuenta}) - {data.num_cuenta}</p>
    </div>
    <form style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
      <h3 style={{fontSize: '1.25rem', fontWeight: 'bold'}}>Añadir Nueva Cuenta</h3>
      <select className="input-field">
        <option>Seleccione Banco</option>
        <option>Bancolombia</option>
        <option>Davivienda</option>
      </select>
      <input type="text" className="input-field" placeholder="Número de Cuenta" />
      <select className="input-field">
        <option>Tipo: Ahorros</option>
        <option>Tipo: Corriente</option>
      </select>
      <button type="submit" className="btn-primary" style={{marginTop: '1.5rem', background: Colors.Primary, color: 'white'}}>Añadir y Establecer como Principal</button> 
    </form>
  </Modal>
);

const EditLaboralInfoModal = ({ data, onClose }) => (
  <Modal title="Actualizar Información Laboral" icon={Briefcase} onClose={onClose}>
    <form style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
      <label style={{fontWeight: '600', color: '#4b5563'}}>Nombre de la Empresa</label>
      <input type="text" className="input-field" defaultValue={data.empresa} />
      <label style={{fontWeight: '600', color: '#4b5563'}}>Cargo</label>
      <input type="text" className="input-field" defaultValue={data.cargo} />
      <label style={{fontWeight: '600', color: '#4b5563'}}>Salario Mensual (Aprox.)</label>
      <input type="number" className="input-field" defaultValue={8500000} />
      <button type="submit" className="btn-primary" style={{marginTop: '1.5rem'}}>Enviar Solicitud de Actualización</button>
    </form>
  </Modal>
);

const ManageReferencesModal = ({ data, onClose }) => (
  <Modal title="Gestionar Referencias" icon={Users} onClose={onClose}>
    <div style={{marginBottom: '1rem', padding: '1rem', backgroundColor: Colors.BgLight, border: `1px solid ${Colors.Border}`, borderRadius: '0.75rem'}}> 
      <p style={{fontWeight: 'bold', color: Colors.Primary, marginBottom: '0.5rem'}}>Referencias Verificadas (2/2)</p>
      <p>Personal: {data.ref_personal}</p>
      <p>Familiar: {data.ref_familiar}</p>
    </div>
    <form style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
      <h3 style={{fontSize: '1.25rem', fontWeight: 'bold'}}>Actualizar Referencia Personal</h3>
      <input type="text" className="input-field" placeholder="Nombre Completo Ref. Personal" />
      <input type="tel" className="input-field" placeholder="Teléfono Ref. Personal" />
      <button type="submit" className="btn-primary" style={{marginTop: '1.5rem'}}>Enviar para Verificación</button>
    </form>
  </Modal>
);

const SecurityConfigModal = ({ onClose }) => (
  <Modal title="Configuración de Seguridad" icon={Key} onClose={onClose}>
    <div style={{display: 'flex', flexDirection: 'column', gap: '1.5rem'}}>
      <div>
        <h3 style={{fontSize: '1.25rem', fontWeight: 'bold', color: '#111827', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem'}}>
          <Lock style={{height: '1.25rem', width: '1.25rem', color: Colors.Danger}} />
          Cambiar Contraseña
        </h3>
        <form style={{display: 'flex', flexDirection: 'column', gap: '0.75rem'}}>
          <input type="password" className="input-field" placeholder="Contraseña Actual" />
          <input type="password" className="input-field" placeholder="Nueva Contraseña" />
          <input type="password" className="input-field" placeholder="Confirmar Nueva Contraseña" />
          <button type="submit" className="btn-primary" style={{background: Colors.Danger, color: 'white', marginTop: '0.5rem'}}>Actualizar Contraseña</button>
        </form>
      </div>

      <div>
        <h3 style={{fontSize: '1.25rem', fontWeight: 'bold', color: '#111827', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem'}}>
          <Aperture style={{height: '1.25rem', width: '1.25rem', color: Colors.Success}} />
          Autenticación de Dos Factores (2FA)
        </h3>
        <p style={{marginBottom: '1rem', color: '#4b5563'}}>El 2FA está actualmente **ACTIVADO**. Desactivar</p>
        <button className="btn-primary" style={{background: Colors.Success, color: 'white'}}>Desactivar 2FA</button>
      </div>
    </div>
  </Modal>
);

const UploadDocumentModal = ({ onClose }) => (
  <Modal title="Subir Nuevo Documento" icon={Upload} onClose={onClose}>
    <form style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
      <label style={{fontWeight: '600', color: '#4b5563'}}>Tipo de Documento</label>
      <select className="input-field">
        <option>Certificado de Ingresos y Retenciones</option>
        <option>Cédula de Ciudadanía (Reverso)</option>
        <option>Otro</option>
      </select>
      <label style={{fontWeight: '600', color: '#4b5563'}}>Seleccionar Archivo (PDF o JPG, máx 5MB)</label>
      <input type="file" style={{padding: '0.5rem', border: '1px solid #d1d5db', borderRadius: '0.5rem'}} accept=".pdf,.jpg,.jpeg" />
      <button type="submit" className="btn-primary" style={{marginTop: '1.5rem', background: Colors.Success, color: 'white'}}>Subir Documento</button>
    </form>
  </Modal>
);

// ==================== CONTENEDOR PRINCIPAL DE PERFIL ====================
const ProfileView = ({ usuario }) => {
  const userId = usuario.id; 
  const mounted = useAnimations();
  const [activeSection, setActiveSection] = useState('personal'); 
  const [activeModal, setActiveModal] = useState(null);

  const [profileData, setProfileData] = useState({
    avatarUrl: 'https://i.pravatar.cc/150?u=juan.perez@email.com', 
    nombre_completo: 'Cargando...',
    email: 'cargando@ejemplo.com',
    telefono: 'Cargando...',
    direccion: 'Cargando...',
    banco: 'Cargando...',
    tipo_cuenta: 'Cargando...',
    num_cuenta: 'Cargando...',
    empresa: 'Cargando...',
    cargo: 'Cargando...',
    antiguedad: 'Cargando...',
    ref_personal: 'Cargando...',
    ref_familiar: 'Cargando...',
    documentos: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfileData = async () => {
      await new Promise(resolve => setTimeout(resolve, 800)); 

      const mockData = {
        avatarUrl: 'https://i.pravatar.cc/150?u=juan.perez@email.com', 
        nombre_completo: usuario.nombre || 'Juan David Pérez C.',
        email: 'juan.perez@email.com',
        telefono: '+57 310 555 1234',
        direccion: 'Calle 123 # 45-67, Bogotá D.C.',
        fecha_nacimiento: '1985-10-20',
        estado_civil: 'Casado',
        banco: 'Bancofinanzas S.A.',
        tipo_cuenta: 'Ahorros',
        num_cuenta: '**** **** **1234',
        empresa: 'Tech Solutions Ltda.',
        cargo: 'Gerente de Proyectos',
        antiguedad: '5 años y 3 meses',
        salario_mensual: '$8.500.000 COP',
        ref_personal: 'Luisa Fernanda R. - 320 XXX 7890',
        ref_familiar: 'Andrés Pérez - 315 XXX 4567',
        documentos: [
          { nombre: 'Cédula de Ciudadanía (Anverso)', estado: 'aprobado', fecha_subida: '2025-01-10' },
          { nombre: 'Certificado Laboral', estado: 'aprobado', fecha_subida: '2025-10-25' },
          { nombre: 'Extracto Bancario (último mes)', estado: 'pendiente', fecha_subida: '2025-11-20' },
          { nombre: 'Declaración de Renta', estado: 'rechazado', fecha_subida: '2025-09-01' },
        ]
      };

      setProfileData(mockData);
      setLoading(false);
    };

    fetchProfileData();
  }, [userId, usuario.nombre]); 

  if (loading) {
    return <LoadingScreen />;
  }

  const renderContent = () => {
    switch (activeSection) {
      case 'personal':
        return (
          <ProfileInfoCard
            icon={User}
            title="Información Personal"
            content={
              <>
                <p style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}><strong><Mail style={{height: '1rem', width: '1rem', color: Colors.TextMuted}} /> Email:</strong> {profileData.email}</p>
                <p style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}><strong><Phone style={{height: '1rem', width: '1rem', color: Colors.TextMuted}} /> Teléfono:</strong> {profileData.telefono}</p>
                <p style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}><strong><MapPin style={{height: '1rem', width: '1rem', color: Colors.TextMuted}} /> Dirección:</strong> {profileData.direccion}</p>
                <p><strong>Fecha Nacimiento:</strong> {profileData.fecha_nacimiento}</p>
                <p><strong>Estado Civil:</strong> {profileData.estado_civil}</p>
              </>
            }
            buttonText="Actualizar Datos Personales"
            mounted={mounted}
            delay="0.5s"
            onAction={() => setActiveModal('personal')}
          />
        );
      case 'bank':
        return (
          <ProfileInfoCard
            icon={Banknote}
            title="Cuentas Bancarias para Desembolso/Retiro"
            content={
              <>
                <p><strong>Banco:</strong> {profileData.banco}</p>
                <p><strong>Tipo de Cuenta:</strong> {profileData.tipo_cuenta}</p>
                <p><strong>Número de Cuenta:</strong> {profileData.num_cuenta}</p>
                <p style={{marginTop: '1rem', padding: '0.5rem', backgroundColor: Colors.BgLight, borderRadius: '0.5rem', color: Colors.Primary, fontSize: '0.9rem'}}>
                  *Todos los desembolsos se harán a esta cuenta principal.
                </p>
              </>
            }
            buttonText="Añadir/Editar Cuentas"
            mounted={mounted}
            delay="0.6s"
            onAction={() => setActiveModal('bank')}
          />
        );
      case 'laboral':
        return (
          <ProfileInfoCard
            icon={Briefcase}
            title="Información Laboral Actual"
            content={
              <>
                <p><strong>Empresa:</strong> {profileData.empresa}</p>
                <p><strong>Cargo:</strong> {profileData.cargo}</p>
                <p><strong>Antigüedad:</strong> {profileData.antiguedad}</p>
                <p><strong>Salario Mensual Estimado:</strong> {profileData.salario_mensual}</p>
              </>
            }
            buttonText="Reportar Cambio Laboral"
            mounted={mounted}
            delay="0.7s"
            onAction={() => setActiveModal('laboral')}
          />
        );
      case 'refs':
        return (
          <ProfileInfoCard
            icon={Users}
            title="Referencias Personales y Familiares"
            content={
              <>
                <p><strong>Referencia Personal:</strong> {profileData.ref_personal}</p>
                <p><strong>Referencia Familiar:</strong> {profileData.ref_familiar}</p>
                <p style={{marginTop: '1rem', padding: '0.5rem', backgroundColor: Colors.BgLight, borderRadius: '0.5rem', color: Colors.Primary, fontSize: '0.9rem'}}>
                  **Estado de Verificación: Verificado (2/2)**
                </p>
              </>
            }
            buttonText="Actualizar o Añadir Referencias"
            mounted={mounted}
            delay="0.8s"
            onAction={() => setActiveModal('refs')}
          />
        );
      case 'docs':
        return <DocumentManagementSection profileData={profileData} mounted={mounted} onAction={() => setActiveModal('docs')} />;
      case 'security':
        return (
          <ProfileInfoCard
            icon={Key}
            title="Seguridad de la Cuenta"
            content={
              <>
                <p><strong>Último Acceso:</strong> Hoy, 12:45 PM desde Bogotá, Colombia</p>
                <p><strong>Autenticación de Dos Factores:</strong> <span style={{color: Colors.Success, fontWeight: 'bold'}}>Activada (Recomendado)</span></p>
                <p><strong>Historial de Dispositivos:</strong> 2 dispositivos activos</p>
              </>
            }
            buttonText="Configurar Opciones de Seguridad"
            mounted={mounted}
            delay="0.9s"
            onAction={() => setActiveModal('security')}
          />
        );
      default:
        return <p>Selecciona una sección.</p>;
    }
  };
  
  const renderActiveModal = () => {
    const closeModal = () => setActiveModal(null);
    switch (activeModal) {
      case 'personal':
        return <EditPersonalDataModal data={profileData} onClose={closeModal} />;
      case 'bank':
        return <ManageBankAccountsModal data={profileData} onClose={closeModal} />;
      case 'laboral':
        return <EditLaboralInfoModal data={profileData} onClose={closeModal} />;
      case 'refs':
        return <ManageReferencesModal data={profileData} onClose={closeModal} />;
      case 'docs':
        return <UploadDocumentModal onClose={closeModal} />;
      case 'security':
        return <SecurityConfigModal onClose={closeModal} />;
      default:
        return null;
    }
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f9fafb', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>
      <GlobalStyles />
      <ProfileHeader name={profileData.nombre_completo.split(' ')[0]} avatarUrl={profileData.avatarUrl} mounted={mounted} />
      <div style={{padding: '2rem 0', paddingBottom: '4rem'}}>
        <div style={{maxWidth: '80rem', margin: '0 auto', padding: '0 1rem'}}>
          {/* MODIFICADO: Layout de Tres Columnas: Navegación (280px) + Contenido (1fr) + Acciones Rápidas (200px) */}
          <div style={{display: 'grid', gridTemplateColumns: '280px 1fr 200px', gap: '2rem'}}>
            
            {/* Columna Izquierda: Navegación Lateral */}
            <ProfileSideNav activeSection={activeSection} setActiveSection={setActiveSection} mounted={mounted} />
            
            {/* Columna Central: Contenido Dinámico */}
            <div>
              {renderContent()}
            </div>

            {/* Columna Derecha: Acciones Rápidas */}
            <QuickActionsSidebar mounted={mounted} setActiveModal={setActiveModal} />

          </div>
        </div>
      </div>
      
      {renderActiveModal()}
    </div>
  );
};

export default ProfileView;