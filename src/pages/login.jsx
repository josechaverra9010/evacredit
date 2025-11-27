import React, { useState } from 'react';
import { Mail, Lock, AlertCircle, LogIn, Loader, CreditCard, Shield, CheckCircle } from 'lucide-react';
// 1. IMPORTACIÓN DEL VIDEO LOCAL
import logoVideo from '../assets/logo.mp4';

// 💡 Se acepta la prop 'onLogin' del componente App.jsx
const LoginPage = ({ onLogin }) => {
// ... (Funciones handleChange, handleSubmit, handleSocialLogin se mantienen iguales)
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    remember: false
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.email || !formData.password) {
      setError('Por favor completa todos los campos');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('http://localhost:8000/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password
        })
      });

      const data = await response.json();

      if (response.ok) {
        // 1. Guardar la sesión en el navegador
        localStorage.setItem('token', data.access_token);
        localStorage.setItem('usuario', JSON.stringify(data.usuario));
        
        // 2. 💡 NOTIFICAR AL COMPONENTE PADRE
        if (onLogin) {
            onLogin(); 
        }
        
        // 3. Redirección condicional por rol
        const userRole = data.usuario.rol;

        if (userRole === 'cliente') {
            window.location.href = '/dashboard';
        } else {
            window.location.href = '/home'; 
        }

      } else {
        setError(data.detail || 'Credenciales incorrectas o cuenta inactiva');
      }
    } catch (err) {
      setError('Error de conexión. Por favor intenta más tarde');
    } finally {
      setLoading(false);
    }
  };

  const handleSocialLogin = (provider) => {
    alert(`Login con ${provider} - Funcionalidad próximamente`);
  };

  return (
    <div style={{
      display: 'flex', 
      minHeight: '100vh', 
      fontFamily: 'system-ui, -apple-system, sans-serif',
      position: 'relative', 
      overflowY: 'auto', 
      backgroundColor: '#000', 
    }}>
      
      <style>{`
        /* ... Estilos CSS (animaciones y base) se mantienen iguales ... */
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        input:focus {
          outline: none;
          border-color: #eab308 !important;
          box-shadow: 0 0 0 3px rgba(234, 179, 8, 0.1) !important;
        }
        input[type="checkbox"] {
          accent-color: #eab308;
        }
        button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        .btn-primary {
          position: relative;
          overflow: hidden;
        }
        .btn-primary::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
          transition: left 0.5s;
        }
        .btn-primary:hover::before {
          left: 100%;
        }
        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 20px rgba(234, 179, 8, 0.3);
        }
        .social-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }
        .feature-card {
          transition: all 0.3s ease;
        }
        .feature-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 16px rgba(234, 179, 8, 0.2);
        }
        @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }

        /* --- CLASES RESPONSIVAS AJUSTADAS (Definitivo) --- */
        .responsive-container {
            display: flex;
            flex-direction: row; 
            width: 100%;
            max-width: 1200px;
            /* CAMBIO CLAVE 1: Eliminamos la altura en el contenedor interno para que el contenido fluya */
            min-height: auto; 
            background-color: transparent;
        }
        
        .content-wrapper {
            position: relative; 
            z-index: 10;
            flex: 1; 
            display: flex; 
            align-items: center; /* Desktop: Centrado Vertical */
            justify-content: center; 
            padding: 32px 0; /* Padding vertical en el wrapper */
            background-color: transparent;
            min-height: 100vh; /* Desktop: Asegura que el centrado funcione si el contenido es corto */
            width: 100%;
            box-sizing: border-box; /* Importante para que el padding no cause scroll extra */
        }


        .title-text {
            font-size: 48px;
        }
        .subtitle-text {
            font-size: 20px;
        }

        /* MEDIA QUERY PARA MÓVILES (Menos de 900px) */
        @media (max-width: 900px) {
            .responsive-container {
                flex-direction: column-reverse; 
                justify-content: flex-start;
                padding-bottom: 0; /* Ya no necesitamos padding inferior excesivo */
                height: auto; 
                min-height: auto; 
            }

            .content-wrapper {
                /* CAMBIO CLAVE 2: ¡La solución al espacio sobrante! */
                min-height: auto; 
                align-items: flex-start; /* Evita que el contenido se centre verticalmente y empuje el scroll */
                padding: 32px 16px; 
            }

            .title-section {
                margin-top: 20px;
                padding: 20px !important;
            }
            
            .title-text {
                font-size: 32px !important; 
            }
            
            .subtitle-text {
                font-size: 16px !important;
            }

            .form-section {
                padding: 20px 0 40px !important; /* Agregamos un padding inferior explícito de 40px aquí */
            }
        }
      `}</style>

      {/* 2. VIDEO DE FONDO (Sin cambios, es fijo) */}
      <div style={{
        position: 'fixed', 
        top: 0,
        left: 0,
        width: '100%',
        height: '100%', 
        zIndex: 0, 
        backgroundColor: '#000',
      }}>
        <video
          autoPlay
          loop
          muted
          playsInline
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            pointerEvents: 'none',
            opacity: 0.6 
          }}
        >
          <source src={logoVideo} type="video/mp4" />
          Tu navegador no soporta el tag de video.
        </video>
      </div>

      {/* 3. CONTENIDO SUPERPUESTO */}
      <div className="content-wrapper">
        
        <div className="responsive-container">
            
            {/* SECCIÓN IZQUIERDA (Title Section) */}
            <div className="title-section" style={{
                flex: 1, 
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '32px',
            }}>
                <div style={{ textAlign: 'center', color: '#fff', maxWidth: '400px', animation: 'fadeIn 1s ease-out', textShadow: '0 4px 12px rgba(0,0,0,0.8)' }}>
                    <h1 className="title-text" style={{fontWeight: 'bold', marginBottom: '16px'}}>
                        Impulsa tu <span style={{color: '#facc15'}}>Finanza</span>
                    </h1>
                    <p className="subtitle-text" style={{lineHeight: '1.6', color: '#d1d5db'}}>
                        La plataforma de créditos ágiles y seguros para hacer crecer tu futuro.
                    </p>
                    <div style={{marginTop: '24px'}}>
                        <Shield size={40} style={{color: '#eab308'}} />
                    </div>
                </div>
            </div>

            {/* SECCIÓN DERECHA (Form Section) */}
            <div className="form-section" style={{
                flex: 1, 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                padding: '32px 0', /* Mantener padding vertical en desktop */
                backgroundColor: 'transparent'
            }}>
                
                {/* Contenedor del Login */}
                <div style={{maxWidth: '28rem', width: '100%', padding: '0 32px', animation: 'fadeIn 0.6s ease-out'}}>
                
                {/* Logo y Encabezado del Formulario */}
                <div style={{textAlign: 'center', marginBottom: '32px'}}>
                    <div style={{
                    width: '80px',
                    height: '80px',
                    margin: '0 auto 16px',
                    borderRadius: '20px',
                    background: 'linear-gradient(135deg, #facc15 0%, #eab308 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 10px 30px rgba(234, 179, 8, 0.3)',
                    animation: 'pulse 2s ease-in-out infinite'
                    }}>
                    <CreditCard size={40} color="#000" strokeWidth={2.5} />
                    </div>
                    
                    <h2 style={{fontSize: '30px', fontWeight: 'bold', marginBottom: '8px', color: '#fff', textShadow: '0 2px 4px rgba(0,0,0,0.7)'}}>
                    Bienvenido a <span style={{color: '#facc15'}}>Ebacredits</span>
                    </h2>
                    <p style={{color: '#d1d5db', marginTop: '8px', textShadow: '0 1px 2px rgba(0,0,0,0.5)'}}>Ingresa a tu cuenta para continuar</p>
                </div>

                {/* Formulario de Login */}
                <div style={{backgroundColor: 'rgba(255, 255, 255, 0.95)', borderRadius: '16px', boxShadow: '0 20px 60px rgba(0, 0, 0, 0.2)', padding: '32px', animation: 'slideIn 0.6s ease-out 0.2s backwards'}}>
                    {error && (
                    <div style={{
                        backgroundColor: '#fee2e2', 
                        border: '1px solid #fca5a5', 
                        color: '#b91c1c', 
                        padding: '16px', 
                        borderRadius: '8px', 
                        marginBottom: '16px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        animation: 'fadeIn 0.3s ease-out'
                    }}>
                        <AlertCircle size={20} />
                        <span>{error}</span>
                    </div>
                    )}

                    <div style={{display: 'flex', flexDirection: 'column', gap: '24px'}}>
                    <div>
                        <label style={{display: 'flex', alignItems: 'center', gap: '8px', color: '#1f2937', fontWeight: '600', marginBottom: '8px'}}>
                        <Mail size={18} color="#eab308" />
                        Correo Electrónico
                        </label>
                        <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        style={{
                            width: '100%', 
                            padding: '12px 16px', 
                            border: '2px solid #e5e7eb', 
                            borderRadius: '10px', 
                            fontSize: '14px', 
                            transition: 'all 0.3s ease', 
                            boxSizing: 'border-box'
                        }}
                        placeholder="tu@email.com"
                        />
                    </div>

                    <div>
                        <label style={{display: 'flex', alignItems: 'center', gap: '8px', color: '#1f2937', fontWeight: '600', marginBottom: '8px'}}>
                        <Lock size={18} color="#eab308" />
                        Contraseña
                        </label>
                        <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        style={{
                            width: '100%', 
                            padding: '12px 16px', 
                            border: '2px solid #e5e7eb', 
                            borderRadius: '10px', 
                            fontSize: '14px', 
                            transition: 'all 0.3s ease', 
                            boxSizing: 'border-box'
                        }}
                        placeholder="••••••••"
                        />
                    </div>

                    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                        <label style={{display: 'flex', alignItems: 'center', cursor: 'pointer'}}>
                        <input
                            type="checkbox"
                            name="remember"
                            checked={formData.remember}
                            onChange={handleChange}
                            style={{marginRight: '8px', width: '18px', height: '18px', cursor: 'pointer'}}
                        />
                        <span style={{fontSize: '14px', color: '#4b5563'}}>Recordarme</span>
                        </label>
                        <a href="/recuperar-password" style={{fontSize: '14px', color: '#ca8a04', textDecoration: 'none', fontWeight: '600', transition: 'color 0.3s'}}>
                        ¿Olvidaste tu contraseña?
                        </a>
                    </div>

                    <button
                        onClick={handleSubmit}
                        disabled={loading}
                        className="btn-primary"
                        style={{
                        width: '100%', 
                        color: '#000', 
                        fontWeight: 'bold', 
                        padding: '14px 24px', 
                        borderRadius: '10px', 
                        transition: 'all 0.3s ease', 
                        border: 'none', 
                        background: 'linear-gradient(135deg, #facc15 0%, #eab308 100%)', 
                        cursor: loading ? 'not-allowed' : 'pointer', 
                        fontSize: '16px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        boxShadow: '0 4px 14px rgba(234, 179, 8, 0.3)'
                        }}
                    >
                        {loading ? (
                        <>
                            <Loader size={20} className="spinner" style={{animation: 'spin 1s linear infinite'}} />
                            <span>Iniciando sesión...</span>
                        </>
                        ) : (
                        <>
                            <LogIn size={20} />
                            <span>Iniciar Sesión</span>
                        </>
                        )}
                    </button>
                    </div>

                    {/* Divider */}
                    <div style={{position: 'relative', margin: '24px 0'}}>
                    <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center'}}>
                        <div style={{width: '100%', borderTop: '1px solid #e5e7eb'}}></div>
                    </div>
                    <div style={{position: 'relative', display: 'flex', justifyContent: 'center', fontSize: '14px'}}>
                        <span style={{paddingLeft: '12px', paddingRight: '12px', backgroundColor: 'rgba(255, 255, 255, 0.95)', color: '#6b7280'}}>o continuar con</span>
                    </div>
                    </div>

                    {/* Social Login */}
                    <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px'}}>
                    <button 
                        onClick={() => handleSocialLogin('Google')}
                        className="social-btn"
                        style={{
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center', 
                        padding: '10px 16px', 
                        border: '2px solid #e5e7eb', 
                        borderRadius: '10px', 
                        cursor: 'pointer', 
                        transition: 'all 0.3s ease', 
                        backgroundColor: '#fff',
                        fontWeight: '500',
                        fontSize: '14px'
                        }}
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" style={{marginRight: '8px'}}>
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                        </svg>
                        Google
                    </button>
                    <button 
                        onClick={() => handleSocialLogin('Facebook')}
                        className="social-btn"
                        style={{
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center', 
                        padding: '10px 16px', 
                        border: '2px solid #e5e7eb', 
                        borderRadius: '10px', 
                        cursor: 'pointer', 
                        transition: 'all 0.3s ease', 
                        backgroundColor: '#fff',
                        fontWeight: '500',
                        fontSize: '14px'
                        }}
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="#1877F2" style={{marginRight: '8px'}}>
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                        </svg>
                        Facebook
                    </button>
                    </div>

                    {/* Registro */}
                    <div style={{marginTop: '24px', textAlign: 'center'}}>
                    <p style={{color: '#4b5563'}}>
                        ¿No tienes cuenta?{' '}
                        <a href="/registro" style={{color: '#ca8a04', fontWeight: '600', textDecoration: 'none', transition: 'color 0.3s'}}>
                        Regístrate aquí
                        </a>
                    </p>
                    </div>
                </div>

                {/* Características (Fin de la vista) */}
                <div style={{marginTop: '32px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', textAlign: 'center'}}>
                    <div className="feature-card" style={{backgroundColor: 'rgba(255, 255, 255, 0.95)', borderRadius: '12px', padding: '20px', boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'}}>
                    <Shield size={28} color="#eab308" style={{marginBottom: '8px'}} />
                    <p style={{fontSize: '12px', color: '#4b5563', fontWeight: '500'}}>100% Seguro</p>
                    </div>
                    <div className="feature-card" style={{backgroundColor: 'rgba(255, 255, 255, 0.95)', borderRadius: '12px', padding: '20px', boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'}}>
                    <Lock size={28} color="#eab308" style={{marginBottom: '8px'}} />
                    <p style={{fontSize: '12px', color: '#4b5563', fontWeight: '500'}}>Encriptado</p>
                    </div>
                    <div className="feature-card" style={{backgroundColor: 'rgba(255, 255, 255, 0.95)', borderRadius: '12px', padding: '20px', boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'}}>
                    <CheckCircle size={28} color="#eab308" style={{marginBottom: '8px'}} />
                    <p style={{fontSize: '12px', color: '#4b5563', fontWeight: '500'}}>Certificado</p>
                    </div>
                </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;