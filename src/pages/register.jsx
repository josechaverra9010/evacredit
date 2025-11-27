import React, { useState } from 'react';
import logoVideo from '../assets/logo.mp4';

const RegistroPage = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    email: '',
    telefono: '',
    tipo_documento: '',
    numero_documento: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    // Validación específica para teléfono: solo números y máximo 10 dígitos
    if (name === 'telefono') {
      const numericValue = value.replace(/\D/g, '');
      if (numericValue.length <= 10) {
        setFormData(prev => ({
          ...prev,
          [name]: numericValue
        }));
      }
      return;
    }
    
    // Validación para número de documento: solo números
    if (name === 'numero_documento') {
      const numericValue = value.replace(/\D/g, '');
      setFormData(prev => ({
        ...prev,
        [name]: numericValue
      }));
      return;
    }
    
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Validaciones individuales con mensajes específicos
    if (!formData.nombre.trim()) {
      setError('El nombre es obligatorio');
      return;
    }

    if (!formData.apellido.trim()) {
      setError('El apellido es obligatorio');
      return;
    }

    if (!formData.email.trim()) {
      setError('El correo electrónico es obligatorio');
      return;
    }

    // Validar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('El formato del correo electrónico es inválido');
      return;
    }

    if (!formData.telefono) {
      setError('El teléfono es obligatorio');
      return;
    }

    if (formData.telefono.length !== 10) {
      setError('El teléfono debe tener exactamente 10 dígitos');
      return;
    }

    if (!formData.tipo_documento) {
      setError('El tipo de documento es obligatorio');
      return;
    }

    if (!formData.numero_documento.trim()) {
      setError('El número de documento es obligatorio');
      return;
    }

    if (formData.numero_documento.length < 6) {
      setError('El número de documento debe tener al menos 6 dígitos');
      return;
    }

    if (!formData.password) {
      setError('La contraseña es obligatoria');
      return;
    }

    if (formData.password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Las contraseñas no coinciden');
      return;
    }

    if (!formData.acceptTerms) {
      setError('Debes aceptar los términos y condiciones');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('http://localhost:8000/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nombre: formData.nombre,
          apellido: formData.apellido,
          email: formData.email,
          telefono: formData.telefono,
          tipo_documento: formData.tipo_documento,
          numero_documento: formData.numero_documento,
          password: formData.password
        })
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess('Registro exitoso. Redirigiendo al login...');
        setTimeout(() => {
          window.location.href = '/login';
        }, 2000);
      } else {
        setError(data.detail || 'Error al registrar. Por favor intenta de nuevo');
      }
    } catch (err) {
      setError('Error de conexión. Por favor intenta más tarde');
    } finally {
      setLoading(false);
    }
  };

  // Iconos SVG
  const WalletIcon = () => (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/>
      <path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/>
      <path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/>
    </svg>
  );

  const UserIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
      <circle cx="12" cy="7" r="4"/>
    </svg>
  );

  const MailIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="16" x="2" y="4" rx="2"/>
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
    </svg>
  );

  const PhoneIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>
  );

  const LockIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2"/>
      <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
    </svg>
  );

  const CardIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="14" x="2" y="5" rx="2"/>
      <line x1="2" x2="22" y1="10" y2="10"/>
    </svg>
  );

  const AlertIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/>
      <path d="M12 9v4"/>
      <path d="M12 17h.01"/>
    </svg>
  );

  const CheckCircleIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
      <polyline points="22 4 12 14.01 9 11.01"/>
    </svg>
  );

  const CheckIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  );

  const LoadingSpinner = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{animation: 'spin 1s linear infinite'}}>
      <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
    </svg>
  );
  
  const ShieldIcon = () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    </svg>
  );

  return (
    <div style={{
      display: 'flex', 
      minHeight: '100vh', 
      fontFamily: 'system-ui, -apple-system, sans-serif',
      position: 'relative', 
      overflow: 'hidden', 
      backgroundColor: '#000',
    }}>
      
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        input:focus, select:focus {
          outline: none;
          border-color: #eab308 !important;
          box-shadow: 0 0 0 3px rgba(234, 179, 8, 0.1) !important;
          transform: translateY(-1px);
        }
        input[type="checkbox"] {
          accent-color: #eab308;
        }
        input[type="checkbox"]:checked {
          animation: pulse 0.3s ease;
        }
        button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        button:not(:disabled):hover {
          transform: translateY(-2px);
          boxShadow: 0 10px 20px rgba(234, 179, 8, 0.3);
        }
        button:not(:disabled):active {
          transform: translateY(0);
        }
        .form-container {
          animation: slideUp 0.6s ease-out;
        }
        .header-animate {
          animation: fadeIn 0.8s ease-out;
        }
        .alert-error {
          animation: shake 0.5s ease-out;
        }
        .alert-success {
          animation: fadeIn 0.5s ease-out;
        }
        input, select, button {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .benefit-card {
          transition: all 0.3s ease;
        }
        .benefit-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 30px -5px rgba(0, 0, 0, 0.15);
        }
        .icon-container {
          transition: all 0.3s ease;
        }
        .icon-container:hover {
          transform: rotate(360deg) scale(1.1);
        }
      `}</style>

      {/* VIDEO DE FONDO */}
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
        </video>
      </div>

      {/* CONTENIDO SUPERPUESTO */}
      <div style={{
        position: 'relative',
        zIndex: 10,
        flex: 1, 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        padding: '32px',
        backgroundColor: 'transparent',
        overflowY: 'auto'
      }}>
        
        <div style={{
          display: 'flex', 
          width: '100%', 
          maxWidth: '1200px', 
          minHeight: 'calc(100vh - 64px)',
          backgroundColor: 'transparent',
          gap: '40px',
          flexWrap: 'wrap'
        }}>
            
             {/* COLUMNA 1: FORMULARIO */}
            <div style={{
                flex: 1, 
                backgroundColor: 'transparent',
                display: 'flex', 
                justifyContent: 'center', 
                alignItems: 'center', 
                padding: '48px 0', 
                minWidth: '300px'
            }}>
                
                <div style={{maxWidth: '42rem', width: '100%', margin: '0 20px'}}>
        
                    {/* Header */}
                    <div className="header-animate" style={{textAlign: 'center', marginBottom: '32px'}}>
                        <div className="icon-container" style={{display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px', color: '#eab308'}}>
                          <WalletIcon />
                        </div>
                        <h2 style={{fontSize: '30px', fontWeight: 'bold', color: '#fff', textShadow: '0 2px 4px rgba(0,0,0,0.7)'}}>
                          Crea tu Cuenta en <span style={{color: '#facc15'}}>Ebacredits</span>
                        </h2>
                        <p style={{color: '#d1d5db', marginTop: '8px', fontSize: '16px', textShadow: '0 1px 2px rgba(0,0,0,0.5)'}}>Comienza tu camino hacia la libertad financiera</p>
                    </div>

                    {/* Formulario Container */}
                    <div className="form-container" style={{backgroundColor: 'rgba(255, 255, 255, 0.95)', borderRadius: '16px', boxShadow: '0 20px 50px -12px rgba(0, 0, 0, 0.2)', padding: '40px', border: '1px solid #f3f4f6'}}>
                        
                        {/* Alertas */}
                        {error && (
                          <div className="alert-error" style={{backgroundColor: '#fee2e2', border: '1px solid #fca5a5', color: '#991b1b', padding: '16px', borderRadius: '12px', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px'}}>
                            <AlertIcon />
                            <span style={{fontSize: '14px'}}>{error}</span>
                          </div>
                        )}

                        {success && (
                          <div className="alert-success" style={{backgroundColor: '#dcfce7', border: '1px solid #86efac', color: '#166534', padding: '16px', borderRadius: '12px', marginBottom: '24px', display: 'flex', alignItems: 'flex-start', gap: '12px'}}>
                            <CheckCircleIcon />
                            <div>
                              <span style={{fontSize: '14px', fontWeight: '600'}}>{success}</span>
                              <p style={{fontSize: '13px', marginTop: '4px', opacity: 0.8}}>Redirigiendo al login...</p>
                            </div>
                          </div>
                        )}

                        <form onSubmit={handleSubmit}>
                          
                          {/* Nombre y Apellido */}
                          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px', marginBottom: '24px'}}>
                            <div>
                              <label style={{display: 'flex', alignItems: 'center', gap: '8px', color: '#1f2937', fontWeight: '600', marginBottom: '10px', fontSize: '14px'}}>
                                <UserIcon /> Nombre *
                              </label>
                              <input
                                type="text"
                                name="nombre"
                                value={formData.nombre}
                                onChange={handleChange}
                                required
                                style={{width: '100%', padding: '14px 16px', border: '2px solid #e5e7eb', borderRadius: '10px', fontSize: '15px', boxSizing: 'border-box', backgroundColor: '#fafafa'}}
                                placeholder="Juan"
                              />
                            </div>

                            <div>
                              <label style={{display: 'flex', alignItems: 'center', gap: '8px', color: '#1f2937', fontWeight: '600', marginBottom: '10px', fontSize: '14px'}}>
                                <UserIcon /> Apellido *
                              </label>
                              <input
                                type="text"
                                name="apellido"
                                value={formData.apellido}
                                onChange={handleChange}
                                required
                                style={{width: '100%', padding: '14px 16px', border: '2px solid #e5e7eb', borderRadius: '10px', fontSize: '15px', boxSizing: 'border-box', backgroundColor: '#fafafa'}}
                                placeholder="Pérez"
                              />
                            </div>
                          </div>

                          {/* Email y Teléfono */}
                          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px', marginBottom: '24px'}}>
                            <div>
                              <label style={{display: 'flex', alignItems: 'center', gap: '8px', color: '#1f2937', fontWeight: '600', marginBottom: '10px', fontSize: '14px'}}>
                                <MailIcon /> Correo Electrónico *
                              </label>
                              <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                style={{width: '100%', padding: '14px 16px', border: '2px solid #e5e7eb', borderRadius: '10px', fontSize: '15px', boxSizing: 'border-box', backgroundColor: '#fafafa'}}
                                placeholder="tu@email.com"
                              />
                            </div>

                            <div>
                              <label style={{display: 'flex', alignItems: 'center', gap: '8px', color: '#1f2937', fontWeight: '600', marginBottom: '10px', fontSize: '14px'}}>
                                <PhoneIcon /> Teléfono * (10 dígitos)
                              </label>
                              <input
                                type="tel"
                                name="telefono"
                                value={formData.telefono}
                                onChange={handleChange}
                                required
                                maxLength="10"
                                style={{width: '100%', padding: '14px 16px', border: '2px solid #e5e7eb', borderRadius: '10px', fontSize: '15px', boxSizing: 'border-box', backgroundColor: '#fafafa'}}
                                placeholder="3001234567"
                              />
                              <small style={{color: '#6b7280', fontSize: '12px', marginTop: '4px', display: 'block'}}>
                                {formData.telefono.length}/10 dígitos
                              </small>
                            </div>
                          </div>

                          {/* Tipo de Documento y Número de Documento */}
                          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px', marginBottom: '24px'}}>
                            <div>
                              <label style={{display: 'flex', alignItems: 'center', gap: '8px', color: '#1f2937', fontWeight: '600', marginBottom: '10px', fontSize: '14px'}}>
                                <CardIcon /> Tipo de Documento *
                              </label>
                              <select
                                name="tipo_documento"
                                value={formData.tipo_documento}
                                onChange={handleChange}
                                required
                                style={{width: '100%', padding: '14px 16px', border: '2px solid #e5e7eb', borderRadius: '10px', fontSize: '15px', boxSizing: 'border-box', backgroundColor: '#fafafa', cursor: 'pointer'}}
                              >
                                <option value="">Selecciona un tipo</option>
                                <option value="CC">Cédula de Ciudadanía</option>
                                <option value="CE">Cédula de Extranjería</option>
                                <option value="TI">Tarjeta de Identidad</option>
                                <option value="PAS">Pasaporte</option>
                                <option value="NIT">NIT</option>
                              </select>
                            </div>

                            <div>
                              <label style={{display: 'flex', alignItems: 'center', gap: '8px', color: '#1f2937', fontWeight: '600', marginBottom: '10px', fontSize: '14px'}}>
                                <CardIcon /> Número de Documento *
                              </label>
                              <input
                                type="text"
                                name="numero_documento"
                                value={formData.numero_documento}
                                onChange={handleChange}
                                required
                                style={{width: '100%', padding: '14px 16px', border: '2px solid #e5e7eb', borderRadius: '10px', fontSize: '15px', boxSizing: 'border-box', backgroundColor: '#fafafa'}}
                                placeholder="1234567890"
                              />
                            </div>
                          </div>

                          {/* Contraseñas */}
                          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px', marginBottom: '24px'}}>
                            <div>
                              <label style={{display: 'flex', alignItems: 'center', gap: '8px', color: '#1f2937', fontWeight: '600', marginBottom: '10px', fontSize: '14px'}}>
                                <LockIcon /> Contraseña *
                              </label>
                              <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                                style={{width: '100%', padding: '14px 16px', border: '2px solid #e5e7eb', borderRadius: '10px', fontSize: '15px', boxSizing: 'border-box', backgroundColor: '#fafafa'}}
                                placeholder="Mínimo 6 caracteres"
                              />
                            </div>

                            <div>
                              <label style={{display: 'flex', alignItems: 'center', gap: '8px', color: '#1f2937', fontWeight: '600', marginBottom: '10px', fontSize: '14px'}}>
                                <LockIcon /> Confirmar Contraseña *
                              </label>
                              <input
                                type="password"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                required
                                style={{width: '100%', padding: '14px 16px', border: '2px solid #e5e7eb', borderRadius: '10px', fontSize: '15px', boxSizing: 'border-box', backgroundColor: '#fafafa'}}
                                placeholder="Repite tu contraseña"
                              />
                            </div>
                          </div>

                          {/* Términos y Condiciones */}
                          <div style={{marginBottom: '28px'}}>
                            <label style={{display: 'flex', alignItems: 'flex-start', cursor: 'pointer'}}>
                              <input
                                type="checkbox"
                                name="acceptTerms"
                                checked={formData.acceptTerms}
                                onChange={handleChange}
                                required
                                style={{marginTop: '4px', marginRight: '12px', width: '18px', height: '18px', cursor: 'pointer'}}
                              />
                              <span style={{fontSize: '14px', color: '#4b5563', lineHeight: '1.6'}}>
                                Acepto los{' '}
                                <a href="/terminos" style={{color: '#ca8a04', textDecoration: 'none', fontWeight: '600', borderBottom: '1px solid transparent', transition: 'border-bottom 0.3s'}}>
                                  Términos y Condiciones
                                </a>{' '}
                                y la{' '}
                                <a href="/privacidad" style={{color: '#ca8a04', textDecoration: 'none', fontWeight: '600', borderBottom: '1px solid transparent', transition: 'border-bottom 0.3s'}}>
                                  Política de Privacidad
                                </a>
                              </span>
                            </label>
                          </div>

                          {/* Botón de Envío */}
                          <button
                            type="submit"
                            disabled={loading}
                            style={{
                              width: '100%', 
                              color: '#000', 
                              fontWeight: '700', 
                              padding: '16px 24px', 
                              borderRadius: '12px', 
                              border: 'none', 
                              background: 'linear-gradient(135deg, #fbbf24 0%, #eab308 100%)', 
                              cursor: loading ? 'not-allowed' : 'pointer', 
                              fontSize: '16px',
                              boxShadow: '0 4px 15px rgba(234, 179, 8, 0.3)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              gap: '10px'
                            }}
                          >
                            {loading ? (
                              <>
                                <LoadingSpinner />
                                <span>Registrando...</span>
                              </>
                            ) : (
                              <>
                                <UserIcon />
                                <span>Crear Cuenta</span>
                              </>
                            )}
                          </button>
                        </form>

                        {/* Divider */}
                        <div style={{position: 'relative', margin: '32px 0'}}>
                          <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center'}}>
                            <div style={{width: '100%', borderTop: '1px solid #e5e7eb'}}></div>
                          </div>
                          <div style={{position: 'relative', display: 'flex', justifyContent: 'center', fontSize: '14px'}}>
                            <span style={{paddingLeft: '12px', paddingRight: '12px', backgroundColor: 'rgba(255, 255, 255, 0.95)', color: '#6b7280', fontWeight: '500'}}>o regístrate con</span>
                          </div>
                        </div>

                        {/* Social Login */}
                        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px'}}>
                          <button onClick={() => {}} style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', padding: '12px 16px', border: '2px solid #e5e7eb', borderRadius: '10px', cursor: 'pointer', backgroundColor: '#fff', fontWeight: '600', fontSize: '14px', color: '#374151', transition: 'all 0.3s ease'}}>
                            <svg width="18" height="18" viewBox="0 0 24 24">
                              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                            </svg>
                            Google
                          </button>
                          <button onClick={() => {}} style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', padding: '12px 16px', border: '2px solid #e5e7eb', borderRadius: '10px', cursor: 'pointer', backgroundColor: '#fff', fontWeight: '600', fontSize: '14px', color: '#374151', transition: 'all 0.3s ease'}}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="#1877F2">
                              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                            </svg>
                            Facebook
                          </button>
                        </div>

                        {/* Login Link */}
                        <div style={{marginTop: '28px', textAlign: 'center'}}>
                          <p style={{color: '#4b5563', fontSize: '14px'}}>
                            ¿Ya tienes cuenta?{' '}
                            <a href="/login" style={{color: '#ca8a04', fontWeight: '600', textDecoration: 'none', borderBottom: '2px solid transparent', transition: 'border-bottom 0.3s'}}>
                              Inicia sesión aquí
                            </a>
                          </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* COLUMNA 2: TÍTULO Y BENEFICIOS */}
            <div style={{
                flex: 1, 
                display: 'flex',
                flexDirection: 'column', 
                alignItems: 'center',
                justifyContent: 'center',
                padding: '32px',
                minWidth: '300px'
            }}>
                {/* Bloque Título */}
                <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', color: '#fff', maxWidth: '400px', animation: 'fadeIn 1s ease-out', textShadow: '0 4px 12px rgba(0,0,0,0.8)', marginBottom: '40px' }}>
                    <h1 style={{fontSize: '40px', fontWeight: 'bold', marginBottom: '16px'}}>
                        Impulsa tu <span style={{color: '#facc15'}}>Finanza</span>
                    </h1>
                    <p style={{fontSize: '18px', lineHeight: '1.6', color: '#d1d5db'}}>
                        La plataforma de créditos ágiles y seguros para hacer crecer tu futuro.
                    </p>
                    <div style={{marginTop: '24px', color: '#eab308'}}>
                        <ShieldIcon />
                    </div>
                </div>

                {/* Bloque Beneficios */}
                <div style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                    borderRadius: '16px', 
                    boxShadow: '0 20px 50px -12px rgba(0, 0, 0, 0.3)', 
                    padding: '32px', 
                    border: '1px solid #f3f4f6',
                    maxWidth: '450px',
                    width: '100%'
                }}>
                    <h3 style={{fontWeight: 'bold', fontSize: '20px', marginBottom: '24px', textAlign: 'center', color: '#111827'}}>
                        Al registrarte obtendrás:
                    </h3>
                    <div style={{display: 'flex', flexDirection: 'column', gap: '16px'}}>
                        <div className="benefit-card" style={{display: 'flex', alignItems: 'flex-start', padding: '16px', borderRadius: '12px', backgroundColor: '#f0f0f0'}}>
                            <span style={{color: '#16a34a', marginRight: '12px', marginTop: '2px', flexShrink: 0}}>
                            <CheckIcon />
                            </span>
                            <div>
                            <p style={{fontWeight: '700', color: '#111827', marginBottom: '4px'}}>Acceso Completo</p>
                            <p style={{fontSize: '14px', color: '#6b7280', lineHeight: '1.5'}}>A todos nuestros productos financieros</p>
                            </div>
                        </div>
                        <div className="benefit-card" style={{display: 'flex', alignItems: 'flex-start', padding: '16px', borderRadius: '12px', backgroundColor: '#f0f0f0'}}>
                            <span style={{color: '#16a34a', marginRight: '12px', marginTop: '2px', flexShrink: 0}}>
                            <CheckIcon />
                            </span>
                            <div>
                            <p style={{fontWeight: '700', color: '#111827', marginBottom: '4px'}}>Asesoría Gratis</p>
                            <p style={{fontSize: '14px', color: '#6b7280', lineHeight: '1.5'}}>Con expertos financieros certificados</p>
                            </div>
                        </div>
                        <div className="benefit-card" style={{display: 'flex', alignItems: 'flex-start', padding: '16px', borderRadius: '12px', backgroundColor: '#f0f0f0'}}>
                            <span style={{color: '#16a34a', marginRight: '12px', marginTop: '2px', flexShrink: 0}}>
                            <CheckIcon />
                            </span>
                            <div>
                            <p style={{fontWeight: '700', color: '#111827', marginBottom: '4px'}}>Dashboard Personal</p>
                            <p style={{fontSize: '14px', color: '#6b7280', lineHeight: '1.5'}}>Gestiona tus finanzas en un solo lugar</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
      </div>
    </div>
  );
};

export default RegistroPage;