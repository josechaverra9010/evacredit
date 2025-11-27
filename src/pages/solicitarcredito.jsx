import React, { useState } from 'react';
import { 
  FaPaperPlane, 
  FaUndo, 
  FaCheckCircle, 
  FaExclamationTriangle,
  FaChevronLeft,
  FaFileAlt
} from 'react-icons/fa';

// Datos de Tipos de Crédito (de creditos.jsx) - Para mantener las opciones disponibles
const tiposCredito = [
    { id: 1, nombre: 'Crédito Personal' },
    { id: 2, nombre: 'Crédito Hipotecario' },
    { id: 3, nombre: 'Crédito Vehicular' },
    { id: 4, nombre: 'Crédito Empresarial' }
];

const SolicitudCreditoPage = () => {
  const [formData, setFormData] = useState({
    nombreCompleto: '',
    email: '',
    telefono: '',
    tipoCredito: '1',
    montoDeseado: 100000,
    plazoMeses: 12,
    tipoPersona: 'fisica',
    aceptaTerminos: false
  });
  const [submissionStatus, setSubmissionStatus] = useState(null); // 'success', 'error', 'loading'

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleMontoChange = (e) => {
    setFormData(prev => ({
        ...prev,
        montoDeseado: Number(e.target.value)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmissionStatus('loading');
    
    // Simular envío de datos a una API
    setTimeout(() => {
      // Validación simple
      if (!formData.aceptaTerminos || !formData.nombreCompleto || formData.montoDeseado < 5000) {
        setSubmissionStatus('error');
      } else {
        setSubmissionStatus('success');
        console.log('Datos de Solicitud:', formData);
      }
    }, 2000);
  };

  const handleReset = () => {
    setFormData({
        nombreCompleto: '',
        email: '',
        telefono: '',
        tipoCredito: '1',
        montoDeseado: 100000,
        plazoMeses: 12,
        tipoPersona: 'fisica',
        aceptaTerminos: false
    });
    setSubmissionStatus(null);
  };

  const getColor = (name) => {
      if (submissionStatus === 'error' && !formData[name]) {
          return '#ef4444'; // Rojo para error
      }
      return '#e5e7eb'; // Gris por defecto
  };

  // Función para volver a la página principal de créditos
  const goToCreditPage = () => {
    window.location.href = '/creditos'; // Asumiendo que la página principal es /creditos
  };

  return (
    <div style={{minHeight: '100vh', backgroundColor: '#f9fafb', fontFamily: 'system-ui, -apple-system, sans-serif', padding: '40px 16px'}}>
      
      {/* Estilos del archivo original */}
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out;
        }

        .btn-primary {
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .btn-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 35px -5px rgba(234, 179, 8, 0.5);
        }

        .btn-primary::before {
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

        .btn-primary:hover::before {
          width: 300px;
          height: 300px;
        }
        
        input[type="range"].slider-input-alt {
            -webkit-appearance: none;
            appearance: none;
            width: 100%;
            height: 10px;
            border-radius: 5px;
            background: linear-gradient(to right, #eab308 0%, #eab308 50%, #e5e7eb 50%, #e5e7eb 100%); /* Placeholder gradient, will be updated */
            outline: none;
            transition: all 0.3s ease;
        }

        input[type="range"].slider-input-alt::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: linear-gradient(135deg, #facc15, #eab308);
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(234, 179, 8, 0.4);
          transition: all 0.2s ease;
        }
        
        input[type="text"]:focus,
        input[type="email"]:focus,
        input[type="number"]:focus,
        select:focus {
          outline: none;
          border-color: #eab308 !important;
          box-shadow: 0 0 0 3px rgba(234, 179, 8, 0.1);
        }
      `}</style>

      <div style={{maxWidth: '50rem', margin: '0 auto'}}>
        
        {/* Header */}
        <div className="animate-fadeInUp" style={{textAlign: 'center', marginBottom: '40px'}}>
            <button 
                onClick={goToCreditPage}
                style={{
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '8px', 
                    marginBottom: '20px', 
                    fontSize: '16px',
                    color: '#eab308',
                    backgroundColor: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    fontWeight: '600'
                }}
            >
                <FaChevronLeft />
                Volver a Opciones de Crédito
            </button>
            <h1 style={{fontSize: '40px', fontWeight: 'bold', marginBottom: '16px'}}>
                Formulario de <span style={{color: '#eab308'}}>Solicitud</span>
            </h1>
            <p style={{color: '#4b5563', fontSize: '18px'}}>
                Completa tus datos para iniciar el proceso. Te contactaremos en menos de 24 horas.
            </p>
        </div>

        {/* Form Card */}
        <div className="animate-fadeInUp" style={{
            backgroundColor: '#fff', 
            borderRadius: '24px', 
            boxShadow: '0 20px 50px -10px rgba(0, 0, 0, 0.15)', 
            padding: '48px', 
            border: '2px solid #facc15',
            animationDelay: '0.2s'
        }}>
          
            {/* Submission Status Message */}
            {submissionStatus === 'success' && (
                <div className="animate-fadeInUp" style={{backgroundColor: '#d1fae5', color: '#065f46', padding: '20px', borderRadius: '12px', marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '12px', border: '1px solid #34d399'}}>
                    <FaCheckCircle style={{fontSize: '24px'}} />
                    <p style={{fontWeight: '600'}}>¡Solicitud Enviada con Éxito!</p>
                    <p style={{fontSize: '14px'}}>Revisa tu correo electrónico para los siguientes pasos.</p>
                </div>
            )}

            {submissionStatus === 'error' && (
                <div className="animate-fadeInUp" style={{backgroundColor: '#fee2e2', color: '#991b1b', padding: '20px', borderRadius: '12px', marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '12px', border: '1px solid #f87171'}}>
                    <FaExclamationTriangle style={{fontSize: '24px'}} />
                    <p style={{fontWeight: '600'}}>Error al Enviar Solicitud</p>
                    <p style={{fontSize: '14px'}}>Por favor, revisa que todos los campos obligatorios estén completos y los términos aceptados.</p>
                </div>
            )}

            {submissionStatus !== 'success' && (
                <form onSubmit={handleSubmit} style={{display: 'flex', flexDirection: 'column', gap: '28px'}}>
                    
                    {/* Datos Personales */}
                    <h3 style={{fontSize: '24px', fontWeight: 'bold', color: '#111827', borderBottom: '2px solid #f3f4f6', paddingBottom: '12px', display: 'flex', alignItems: 'center', gap: '10px'}}>
                        <FaFileAlt style={{color: '#eab308'}} /> Información Personal
                    </h3>
                    
                    <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px'}}>
                        <div>
                            <label htmlFor="nombreCompleto" style={{display: 'block', color: '#1f2937', fontWeight: '600', marginBottom: '8px'}}>Nombre Completo *</label>
                            <input
                                type="text"
                                id="nombreCompleto"
                                name="nombreCompleto"
                                value={formData.nombreCompleto}
                                onChange={handleChange}
                                required
                                style={{width: '100%', padding: '12px 16px', border: `2px solid ${getColor('nombreCompleto')}`, borderRadius: '10px', fontSize: '15px', boxSizing: 'border-box', transition: 'border-color 0.2s ease'}}
                            />
                        </div>
                        <div>
                            <label htmlFor="email" style={{display: 'block', color: '#1f2937', fontWeight: '600', marginBottom: '8px'}}>Correo Electrónico *</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                style={{width: '100%', padding: '12px 16px', border: '2px solid #e5e7eb', borderRadius: '10px', fontSize: '15px', boxSizing: 'border-box', transition: 'border-color 0.2s ease'}}
                            />
                        </div>
                        <div>
                            <label htmlFor="telefono" style={{display: 'block', color: '#1f2937', fontWeight: '600', marginBottom: '8px'}}>Teléfono de Contacto *</label>
                            <input
                                type="tel"
                                id="telefono"
                                name="telefono"
                                value={formData.telefono}
                                onChange={handleChange}
                                required
                                style={{width: '100%', padding: '12px 16px', border: '2px solid #e5e7eb', borderRadius: '10px', fontSize: '15px', boxSizing: 'border-box', transition: 'border-color 0.2s ease'}}
                            />
                        </div>
                        <div>
                            <label htmlFor="tipoPersona" style={{display: 'block', color: '#1f2937', fontWeight: '600', marginBottom: '8px'}}>Tipo de Solicitante *</label>
                            <select
                                id="tipoPersona"
                                name="tipoPersona"
                                value={formData.tipoPersona}
                                onChange={handleChange}
                                style={{width: '100%', padding: '12px 16px', border: '2px solid #e5e7eb', borderRadius: '10px', fontSize: '15px', boxSizing: 'border-box', backgroundColor: '#fff', cursor: 'pointer', fontWeight: '500', transition: 'all 0.2s ease'}}
                            >
                                <option value="fisica">Persona Física</option>
                                <option value="juridica">Persona Jurídica (Empresa)</option>
                            </select>
                        </div>
                    </div>

                    {/* Detalles del Crédito */}
                    <h3 style={{fontSize: '24px', fontWeight: 'bold', color: '#111827', borderBottom: '2px solid #f3f4f6', paddingBottom: '12px', marginTop: '30px', display: 'flex', alignItems: 'center', gap: '10px'}}>
                        <FaFileAlt style={{color: '#eab308'}} /> Detalles del Crédito
                    </h3>
                    
                    <div>
                        <label htmlFor="tipoCredito" style={{display: 'block', color: '#1f2937', fontWeight: '600', marginBottom: '8px'}}>Tipo de Crédito *</label>
                        <select
                            id="tipoCredito"
                            name="tipoCredito"
                            value={formData.tipoCredito}
                            onChange={handleChange}
                            required
                            style={{width: '100%', padding: '12px 16px', border: '2px solid #e5e7eb', borderRadius: '10px', fontSize: '15px', boxSizing: 'border-box', backgroundColor: '#fff', cursor: 'pointer', fontWeight: '500', transition: 'all 0.2s ease'}}
                        >
                            {tiposCredito.map(tipo => (
                                <option key={tipo.id} value={tipo.id}>{tipo.nombre}</option>
                            ))}
                        </select>
                    </div>

                    {/* Monto Deseado Slider */}
                    <div>
                        <label style={{display: 'block', color: '#1f2937', fontWeight: '600', marginBottom: '12px', fontSize: '16px'}}>Monto Deseado: <span style={{color: '#ca8a04', fontWeight: '700'}}>${formData.montoDeseado.toLocaleString()}</span> *</label>
                        <input 
                            type="range" 
                            min="5000" 
                            max="1000000" 
                            value={formData.montoDeseado}
                            step="5000"
                            onChange={handleMontoChange}
                            className="slider-input-alt"
                            style={{width: '100%', marginBottom: '12px'}}
                        />
                        <div style={{display: 'flex', justifyContent: 'space-between', color: '#9ca3af', fontSize: '14px'}}>
                            <span>$5,000</span>
                            <span>$1,000,000</span>
                        </div>
                    </div>
                    
                    {/* Plazo Meses */}
                    <div>
                        <label htmlFor="plazoMeses" style={{display: 'block', color: '#1f2937', fontWeight: '600', marginBottom: '8px'}}>Plazo Deseado (meses) *</label>
                        <input
                            type="number"
                            id="plazoMeses"
                            name="plazoMeses"
                            min="6"
                            max="360" // Un máximo razonable que cubra hipotecario (360)
                            value={formData.plazoMeses}
                            onChange={handleChange}
                            required
                            style={{width: '100%', padding: '12px 16px', border: '2px solid #e5e7eb', borderRadius: '10px', fontSize: '15px', boxSizing: 'border-box', transition: 'border-color 0.2s ease'}}
                        />
                        <p style={{color: '#9ca3af', fontSize: '12px', marginTop: '4px'}}>Mínimo: 6 meses. Máximo: 360 meses (depende del tipo de crédito).</p>
                    </div>

                    {/* Términos y Condiciones */}
                    <div style={{display: 'flex', alignItems: 'center', marginTop: '20px'}}>
                        <input
                            type="checkbox"
                            id="aceptaTerminos"
                            name="aceptaTerminos"
                            checked={formData.aceptaTerminos}
                            onChange={handleChange}
                            required
                            style={{
                                width: '20px', 
                                height: '20px', 
                                marginRight: '12px', 
                                cursor: 'pointer',
                                accentColor: '#eab308' // Color del checkbox
                            }}
                        />
                        <label htmlFor="aceptaTerminos" style={{fontSize: '15px', color: '#1f2937'}}>
                            Acepto los <span style={{color: '#eab308', fontWeight: '600', cursor: 'pointer'}}>Términos y Condiciones</span> y la <span style={{color: '#eab308', fontWeight: '600', cursor: 'pointer'}}>Política de Privacidad</span>. *
                        </label>
                        {submissionStatus === 'error' && !formData.aceptaTerminos && (
                            <FaExclamationTriangle style={{color: '#ef4444', marginLeft: '10px', fontSize: '16px'}} title="Campo Requerido"/>
                        )}
                    </div>
                    
                    {/* Botones de Acción */}
                    <div style={{display: 'flex', gap: '20px', marginTop: '20px'}}>
                        <button 
                            type="button"
                            onClick={handleReset}
                            style={{color: '#4b5563', padding: '14px 28px', borderRadius: '12px', fontWeight: 'bold', background: '#e5e7eb', border: 'none', width: 'auto', cursor: 'pointer', fontSize: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', transition: 'background 0.3s ease, transform 0.3s ease'}}
                        >
                            <FaUndo style={{fontSize: '14px'}} />
                            <span>Limpiar Formulario</span>
                        </button>

                        <button 
                            type="submit"
                            disabled={submissionStatus === 'loading'}
                            className="btn-primary"
                            style={{color: '#000', padding: '14px 36px', borderRadius: '12px', fontWeight: 'bold', background: 'linear-gradient(135deg, #facc15, #eab308)', border: 'none', width: '100%', cursor: 'pointer', fontSize: '17px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', boxShadow: '0 10px 25px -5px rgba(234, 179, 8, 0.4)'}}
                        >
                            {submissionStatus === 'loading' ? (
                                <span style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
                                    <div style={{border: '4px solid #f3f3f3', borderTop: '4px solid #eab308', borderRadius: '50%', width: '20px', height: '20px', animation: 'spin 1s linear infinite'}}></div>
                                    Enviando...
                                </span>
                            ) : (
                                <>
                                    <span>Enviar Solicitud</span>
                                    <FaPaperPlane />
                                </>
                            )}
                        </button>
                    </div>
                </form>
            )}
        </div>
        
      </div>
      {/* Required style for the loading spinner */}
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default SolicitudCreditoPage;