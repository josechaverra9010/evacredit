import React, { useState, useEffect } from 'react';
import { 
  FaMoneyBillWave, 
  FaHome, 
  FaCar, 
  FaBriefcase,
  FaCheckCircle,
  FaArrowLeft,
  FaArrowRight,
  FaClock,
  FaShieldAlt,
  FaPercentage,
  FaCalendarAlt,
  FaHandHoldingUsd,
  FaFileAlt,
  FaUserCheck,
  FaChartLine,
  FaExclamationTriangle,
  FaInfoCircle
} from 'react-icons/fa';

const DetallesCreditoPage = () => {
  const [loanAmount, setLoanAmount] = useState(100000);
  const [loanTerm, setLoanTerm] = useState(12);
  const [activeTab, setActiveTab] = useState('caracteristicas');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Obtener tipo de crédito desde URL (simulado)
  const urlParams = new URLSearchParams(window.location.search);
  const tipoId = parseInt(urlParams.get('tipo')) || 1;

  const tiposCredito = [
    {
      id: 1,
      nombre: 'Crédito Personal',
      descripcion: 'Para tus proyectos personales',
      icon: <FaMoneyBillWave />,
      tasa_min: 8.5,
      tasa_max: 15.0,
      monto_min: 5000,
      monto_max: 300000,
      plazo_min: 6,
      plazo_max: 48,
      color: '#3b82f6'
    },
    {
      id: 2,
      nombre: 'Crédito Hipotecario',
      descripcion: 'Compra la casa de tus sueños',
      icon: <FaHome />,
      tasa_min: 9.5,
      tasa_max: 12.5,
      monto_min: 500000,
      monto_max: 5000000,
      plazo_min: 60,
      plazo_max: 360,
      color: '#10b981'
    },
    {
      id: 3,
      nombre: 'Crédito Vehicular',
      descripcion: 'Tu auto nuevo o seminuevo',
      icon: <FaCar />,
      tasa_min: 10.0,
      tasa_max: 14.0,
      monto_min: 50000,
      monto_max: 800000,
      plazo_min: 12,
      plazo_max: 72,
      color: '#8b5cf6'
    },
    {
      id: 4,
      nombre: 'Crédito Empresarial',
      descripcion: 'Impulsa tu negocio',
      icon: <FaBriefcase />,
      tasa_min: 12.0,
      tasa_max: 18.0,
      monto_min: 100000,
      monto_max: 2000000,
      plazo_min: 12,
      plazo_max: 60,
      color: '#f59e0b'
    }
  ];

  const credito = tiposCredito.find(t => t.id === tipoId) || tiposCredito[0];

  const calculateLoan = () => {
    const rate = (credito.tasa_min / 100) / 12;
    const payment = (loanAmount * rate * Math.pow(1 + rate, loanTerm)) / 
                   (Math.pow(1 + rate, loanTerm) - 1);
    const total = payment * loanTerm;
    const intereses = total - loanAmount;
    return { payment, total, intereses };
  };

  const { payment, total, intereses } = calculateLoan();

  const caracteristicas = [
    {
      icon: <FaPercentage />,
      titulo: 'Tasa Competitiva',
      descripcion: `Desde ${credito.tasa_min}% anual, una de las más bajas del mercado`
    },
    {
      icon: <FaClock />,
      titulo: 'Aprobación Rápida',
      descripcion: 'Respuesta en menos de 24 horas hábiles'
    },
    {
      icon: <FaHandHoldingUsd />,
      titulo: 'Sin Comisiones Ocultas',
      descripcion: 'Transparencia total en todos los costos'
    },
    {
      icon: <FaShieldAlt />,
      titulo: '100% Seguro',
      descripcion: 'Proceso encriptado y protegido'
    },
    {
      icon: <FaCalendarAlt />,
      titulo: 'Plazos Flexibles',
      descripcion: `Desde ${credito.plazo_min} hasta ${credito.plazo_max} meses`
    },
    {
      icon: <FaUserCheck />,
      titulo: 'Sin Penalización',
      descripcion: 'Pago anticipado sin cargos adicionales'
    }
  ];

  const beneficios = [
    'Desembolso en menos de 48 horas una vez aprobado',
    'Sin cobro de comisión por apertura en montos menores a $100,000',
    'Asesoría personalizada durante todo el proceso',
    'Posibilidad de reestructuración si tu situación cambia',
    'Acceso a línea de crédito pre-aprobada después del primer crédito',
    'Programa de lealtad con mejores tasas en futuros créditos',
    'Seguro de vida opcional incluido sin costo adicional',
    'Portal en línea para consultar tu crédito 24/7'
  ];

  const requisitos = credito.id === 4 ? [
    'Acta constitutiva y modificaciones vigentes',
    'RFC y Constancia de Situación Fiscal actualizada',
    'Estados financieros de los últimos 2 años',
    'Identificación oficial del representante legal',
    'Estados de cuenta bancarios de los últimos 6 meses',
    'Comprobante de domicilio fiscal no mayor a 3 meses',
    'Declaraciones anuales de los últimos 2 ejercicios',
    'Referencias comerciales y bancarias'
  ] : [
    'Ser mayor de 18 años y menor de 70 al término del crédito',
    'Identificación oficial vigente (INE/Pasaporte)',
    'Comprobante de domicilio no mayor a 3 meses',
    'Comprobantes de ingresos (últimos 3 meses)',
    'Estado de cuenta bancario (últimos 3 meses)',
    'Referencias personales (2 mínimo)',
    'CURP y RFC',
    'Buró de crédito favorable (score mínimo 650)'
  ];

  const documentosAdicionales = credito.id === 2 ? [
    'Avalúo del inmueble por perito autorizado',
    'Escrituras del inmueble si es segunda compra',
    'Constancia de no adeudo predial',
    'Certificado de libertad de gravamen'
  ] : credito.id === 3 ? [
    'Factura del vehículo (copia)',
    'Póliza de seguro vigente o cotización',
    'Tenencia vehicular al corriente',
    'Verificación vehicular vigente'
  ] : [];

  const costos = [
    { concepto: 'Comisión por apertura', monto: loanAmount > 100000 ? '2% del monto' : 'Sin costo' },
    { concepto: 'Anualidad', monto: 'Sin costo' },
    { concepto: 'Seguro de vida (opcional)', monto: '0.05% mensual' },
    { concepto: 'Seguro de desempleo (opcional)', monto: '0.03% mensual' },
    { concepto: 'Pago anticipado', monto: 'Sin penalización' },
    { concepto: 'Reestructuración', monto: '$500 + IVA' }
  ];

  return (
    <div style={{minHeight: '100vh', backgroundColor: '#f9fafb', fontFamily: 'system-ui, -apple-system, sans-serif'}}>
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-30px); }
          to { opacity: 1; transform: translateX(0); }
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }

        .animate-fadeInUp { animation: fadeInUp 0.8s ease-out; }
        .animate-slideInLeft { animation: slideInLeft 0.8s ease-out; }

        .feature-card {
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .feature-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(234, 179, 8, 0.1), transparent);
          transition: left 0.5s ease;
        }

        .feature-card:hover::before { left: 100%; }
        .feature-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px -10px rgba(0, 0, 0, 0.15);
        }

        .tab-button {
          transition: all 0.3s ease;
          position: relative;
        }

        .tab-button.active::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          right: 0;
          height: 3px;
          background: linear-gradient(90deg, #facc15, #eab308);
          border-radius: 3px 3px 0 0;
        }

        .slider-input {
          -webkit-appearance: none;
          appearance: none;
          width: 100%;
          height: 10px;
          border-radius: 5px;
          background: linear-gradient(to right, #eab308 0%, #eab308 50%, #e5e7eb 50%, #e5e7eb 100%);
          outline: none;
        }

        .slider-input::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: linear-gradient(135deg, #facc15, #eab308);
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(234, 179, 8, 0.4);
          transition: all 0.2s ease;
        }

        .slider-input::-webkit-slider-thumb:hover {
          transform: scale(1.2);
          box-shadow: 0 6px 16px rgba(234, 179, 8, 0.6);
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

        .alert-box {
          animation: fadeInUp 0.5s ease-out;
        }
      `}</style>

      {/* Hero Section */}
      <section style={{background: 'linear-gradient(135deg, #000 0%, #1f2937 50%, #000 100%)', color: '#fff', padding: '60px 16px', position: 'relative', overflow: 'hidden'}}>
        <div style={{maxWidth: '80rem', margin: '0 auto', position: 'relative', zIndex: 1}}>
          <button 
            onClick={() => window.history.back()}
            style={{display: 'flex', alignItems: 'center', gap: '8px', color: '#facc15', background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '15px', marginBottom: '32px', padding: '8px 0', transition: 'all 0.2s ease'}}
          >
            <FaArrowLeft /> Volver a Créditos
          </button>

          <div style={{display: 'grid', gridTemplateColumns: '1fr', gap: '40px', alignItems: 'center'}}>
            <div className="animate-fadeInUp">
              <div style={{display: 'inline-flex', alignItems: 'center', gap: '12px', backgroundColor: 'rgba(250, 204, 21, 0.1)', padding: '8px 20px', borderRadius: '50px', marginBottom: '24px', border: '1px solid rgba(250, 204, 21, 0.3)'}}>
                <div style={{fontSize: '32px', color: '#facc15'}}>
                  {credito.icon}
                </div>
                <span style={{color: '#facc15', fontSize: '14px', fontWeight: '600'}}>{credito.descripcion}</span>
              </div>
              
              <h1 style={{fontSize: '48px', fontWeight: 'bold', marginBottom: '20px', lineHeight: '1.2'}}>
                {credito.nombre}
              </h1>
              
              <p style={{fontSize: '20px', color: '#d1d5db', maxWidth: '48rem', marginBottom: '32px', lineHeight: '1.6'}}>
                Obtén el financiamiento que necesitas con las mejores condiciones del mercado. Proceso 100% digital y aprobación inmediata.
              </p>

              <div style={{display: 'flex', gap: '24px', flexWrap: 'wrap'}}>
                <div style={{textAlign: 'center'}}>
                  <p style={{fontSize: '14px', color: '#9ca3af', marginBottom: '4px'}}>Tasa desde</p>
                  <p style={{fontSize: '32px', fontWeight: 'bold', color: '#facc15'}}>{credito.tasa_min}%</p>
                </div>
                <div style={{height: '60px', width: '1px', backgroundColor: 'rgba(255, 255, 255, 0.2)'}}></div>
                <div style={{textAlign: 'center'}}>
                  <p style={{fontSize: '14px', color: '#9ca3af', marginBottom: '4px'}}>Hasta</p>
                  <p style={{fontSize: '32px', fontWeight: 'bold', color: '#facc15'}}>${(credito.monto_max/1000)}K</p>
                </div>
                <div style={{height: '60px', width: '1px', backgroundColor: 'rgba(255, 255, 255, 0.2)'}}></div>
                <div style={{textAlign: 'center'}}>
                  <p style={{fontSize: '14px', color: '#9ca3af', marginBottom: '4px'}}>Plazo hasta</p>
                  <p style={{fontSize: '32px', fontWeight: 'bold', color: '#facc15'}}>{credito.plazo_max}m</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs de Navegación */}
      <section style={{backgroundColor: '#fff', borderBottom: '1px solid #e5e7eb', position: 'sticky', top: 0, zIndex: 50}}>
        <div style={{maxWidth: '80rem', margin: '0 auto', padding: '0 16px'}}>
          <div style={{display: 'flex', gap: '8px', overflowX: 'auto'}}>
            {[
              {id: 'caracteristicas', label: 'Características'},
              {id: 'calculadora', label: 'Calculadora'},
              {id: 'requisitos', label: 'Requisitos'},
              {id: 'costos', label: 'Costos'}
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
                style={{
                  padding: '16px 24px',
                  border: 'none',
                  backgroundColor: 'transparent',
                  cursor: 'pointer',
                  fontSize: '15px',
                  fontWeight: activeTab === tab.id ? '700' : '500',
                  color: activeTab === tab.id ? '#eab308' : '#6b7280',
                  borderBottom: '2px solid transparent',
                  whiteSpace: 'nowrap'
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Contenido por Tab */}
      <section style={{padding: '80px 16px', backgroundColor: '#f9fafb'}}>
        <div style={{maxWidth: '80rem', margin: '0 auto'}}>
          
          {/* Tab: Características */}
          {activeTab === 'caracteristicas' && (
            <div>
              <h2 style={{fontSize: '36px', fontWeight: 'bold', marginBottom: '16px', textAlign: 'center'}}>
                Características del <span style={{color: '#eab308'}}>{credito.nombre}</span>
              </h2>
              <p style={{color: '#6b7280', fontSize: '18px', textAlign: 'center', marginBottom: '48px'}}>
                Todo lo que necesitas saber sobre este producto financiero
              </p>

              <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px', marginBottom: '64px'}}>
                {caracteristicas.map((car, idx) => (
                  <div key={idx} className="feature-card" style={{backgroundColor: '#fff', borderRadius: '16px', padding: '32px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', border: '2px solid #f3f4f6'}}>
                    <div style={{width: '56px', height: '56px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #facc15, #eab308)', marginBottom: '20px', fontSize: '24px', color: '#000'}}>
                      {car.icon}
                    </div>
                    <h3 style={{fontSize: '20px', fontWeight: 'bold', marginBottom: '12px', color: '#111827'}}>{car.titulo}</h3>
                    <p style={{color: '#6b7280', lineHeight: '1.6', fontSize: '15px'}}>{car.descripcion}</p>
                  </div>
                ))}
              </div>

              <div style={{backgroundColor: '#fff', borderRadius: '20px', padding: '48px', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)', border: '2px solid #fef3c7'}}>
                <h3 style={{fontSize: '28px', fontWeight: 'bold', marginBottom: '32px', color: '#111827', textAlign: 'center'}}>
                  Beneficios Adicionales
                </h3>
                <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px'}}>
                  {beneficios.map((ben, idx) => (
                    <div key={idx} style={{display: 'flex', alignItems: 'flex-start', gap: '12px'}}>
                      <FaCheckCircle style={{color: '#16a34a', fontSize: '20px', flexShrink: 0, marginTop: '2px'}} />
                      <span style={{color: '#4b5563', fontSize: '15px', lineHeight: '1.6'}}>{ben}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Tab: Calculadora */}
          {activeTab === 'calculadora' && (
            <div style={{maxWidth: '56rem', margin: '0 auto'}}>
              <h2 style={{fontSize: '36px', fontWeight: 'bold', marginBottom: '16px', textAlign: 'center'}}>
                Calcula tu <span style={{color: '#eab308'}}>Crédito</span>
              </h2>
              <p style={{color: '#6b7280', fontSize: '18px', textAlign: 'center', marginBottom: '48px'}}>
                Simula tu crédito y conoce exactamente cuánto pagarás
              </p>

              <div style={{backgroundColor: '#fff', borderRadius: '24px', padding: '48px', boxShadow: '0 20px 50px -10px rgba(0, 0, 0, 0.15)', border: '2px solid #facc15', background: 'linear-gradient(to bottom right, #ffffff, #fefce8)'}}>
                <div style={{display: 'flex', flexDirection: 'column', gap: '32px'}}>
                  <div>
                    <label style={{display: 'block', color: '#1f2937', fontWeight: '700', marginBottom: '12px', fontSize: '16px'}}>
                      Monto del Crédito
                    </label>
                    <input 
                      type="range" 
                      min={credito.monto_min}
                      max={credito.monto_max}
                      value={loanAmount}
                      step="5000"
                      onChange={(e) => setLoanAmount(Number(e.target.value))}
                      className="slider-input"
                      style={{width: '100%', marginBottom: '12px'}}
                    />
                    <div style={{fontSize: '42px', fontWeight: 'bold', color: '#ca8a04', textAlign: 'center'}}>
                      ${loanAmount.toLocaleString()}
                    </div>
                    <div style={{display: 'flex', justifyContent: 'space-between', marginTop: '8px', fontSize: '13px', color: '#9ca3af'}}>
                      <span>${credito.monto_min.toLocaleString()}</span>
                      <span>${credito.monto_max.toLocaleString()}</span>
                    </div>
                  </div>

                  <div>
                    <label style={{display: 'block', color: '#1f2937', fontWeight: '700', marginBottom: '12px', fontSize: '16px'}}>
                      Plazo (meses)
                    </label>
                    <input 
                      type="range" 
                      min={credito.plazo_min}
                      max={credito.plazo_max}
                      value={loanTerm}
                      step="6"
                      onChange={(e) => setLoanTerm(Number(e.target.value))}
                      className="slider-input"
                      style={{width: '100%', marginBottom: '12px'}}
                    />
                    <div style={{fontSize: '42px', fontWeight: 'bold', color: '#ca8a04', textAlign: 'center'}}>
                      {loanTerm} meses
                    </div>
                    <div style={{display: 'flex', justifyContent: 'space-between', marginTop: '8px', fontSize: '13px', color: '#9ca3af'}}>
                      <span>{credito.plazo_min} meses</span>
                      <span>{credito.plazo_max} meses</span>
                    </div>
                  </div>

                  <div style={{background: 'linear-gradient(135deg, #000 0%, #1f2937 100%)', color: '#fff', padding: '40px', borderRadius: '16px', boxShadow: '0 15px 35px -5px rgba(0, 0, 0, 0.3)'}}>
                    <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '24px'}}>
                      <div style={{textAlign: 'center'}}>
                        <p style={{fontSize: '13px', color: '#facc15', marginBottom: '8px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px'}}>Pago Mensual</p>
                        <p style={{fontSize: '36px', fontWeight: 'bold'}}>${Math.round(payment).toLocaleString()}</p>
                      </div>
                      <div style={{textAlign: 'center'}}>
                        <p style={{fontSize: '13px', color: '#facc15', marginBottom: '8px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px'}}>Total a Pagar</p>
                        <p style={{fontSize: '36px', fontWeight: 'bold'}}>${Math.round(total).toLocaleString()}</p>
                      </div>
                      <div style={{textAlign: 'center'}}>
                        <p style={{fontSize: '13px', color: '#facc15', marginBottom: '8px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px'}}>Intereses</p>
                        <p style={{fontSize: '36px', fontWeight: 'bold'}}>${Math.round(intereses).toLocaleString()}</p>
                      </div>
                    </div>
                  </div>

                  <div className="alert-box" style={{backgroundColor: '#fef3c7', border: '1px solid #fde047', borderRadius: '12px', padding: '16px', display: 'flex', gap: '12px'}}>
                    <FaInfoCircle style={{color: '#ca8a04', fontSize: '20px', flexShrink: 0, marginTop: '2px'}} />
                    <div>
                      <p style={{color: '#92400e', fontSize: '14px', fontWeight: '600', marginBottom: '4px'}}>Estimación informativa</p>
                      <p style={{color: '#92400e', fontSize: '13px', lineHeight: '1.5'}}>
                        Este cálculo es aproximado. La tasa final será determinada según tu perfil crediticio. Tasa utilizada: {credito.tasa_min}% anual.
                      </p>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={() => window.location.href = '/solicitar-credito'}
                  className="btn-primary"
                  style={{color: '#000', padding: '18px 36px', borderRadius: '12px', fontWeight: 'bold', background: 'linear-gradient(135deg, #facc15, #eab308)', border: 'none', width: '100%', cursor: 'pointer', marginTop: '32px', fontSize: '17px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', boxShadow: '0 10px 25px -5px rgba(234, 179, 8, 0.4)'}}
                >
                  <span>Solicitar Este Crédito</span>
                  <FaArrowRight />
                </button>
              </div>
            </div>
          )}

          {/* Tab: Requisitos */}
          {activeTab === 'requisitos' && (
            <div>
              <h2 style={{fontSize: '36px', fontWeight: 'bold', marginBottom: '16px', textAlign: 'center'}}>
                Requisitos y <span style={{color: '#eab308'}}>Documentación</span>
              </h2>
              <p style={{color: '#6b7280', fontSize: '18px', textAlign: 'center', marginBottom: '48px'}}>
                Prepara estos documentos para agilizar tu solicitud
              </p>

              <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '32px', marginBottom: documentosAdicionales.length > 0 ? '48px' : '0'}}>
                <div style={{backgroundColor: '#fff', borderRadius: '20px', padding: '40px', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)', border: '2px solid #f3f4f6'}}>
                  <div style={{display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '28px'}}>
                    <div style={{width: '56px', height: '56px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #facc15, #eab308)'}}>
                      <FaFileAlt style={{fontSize: '24px', color: '#000'}} />
                    </div>
                    <h3 style={{fontSize: '22px', fontWeight: 'bold', color: '#111827'}}>Documentos Básicos</h3>
                  </div>
                  <ul style={{display: 'flex', flexDirection: 'column', gap: '16px'}}>
                    {requisitos.map((req, idx) => (
                      <li key={idx} style={{display: 'flex', alignItems: 'flex-start', gap: '12px'}}>
                        <FaCheckCircle style={{color: '#16a34a', fontSize: '18px', flexShrink: 0, marginTop: '3px'}} />
                        <span style={{color: '#4b5563', fontSize: '15px', lineHeight: '1.6'}}>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {documentosAdicionales.length > 0 && (
                  <div style={{backgroundColor: '#fff', borderRadius: '20px', padding: '40px', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)', border: '2px solid #f3f4f6'}}>
                    <div style={{display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '28px'}}>
                      <div style={{width: '56px', height: '56px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #facc15, #eab308)'}}>
                        <FaChartLine style={{fontSize: '24px', color: '#000'}} />
                      </div>
                      <h3 style={{fontSize: '22px', fontWeight: 'bold', color: '#111827'}}>Documentos Adicionales</h3>
                    </div>
                    <ul style={{display: 'flex', flexDirection: 'column', gap: '16px'}}>
                      {documentosAdicionales.map((doc, idx) => (
                        <li key={idx} style={{display: 'flex', alignItems: 'flex-start', gap: '12px'}}>
                          <FaCheckCircle style={{color: '#16a34a', fontSize: '18px', flexShrink: 0, marginTop: '3px'}} />
                          <span style={{color: '#4b5563', fontSize: '15px', lineHeight: '1.6'}}>{doc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="alert-box" style={{backgroundColor: '#dbeafe', border: '1px solid #93c5fd', borderRadius: '16px', padding: '24px', display: 'flex', gap: '16px', maxWidth: '56rem', margin: '0 auto'}}>
                <FaExclamationTriangle style={{color: '#1e40af', fontSize: '24px', flexShrink: 0, marginTop: '2px'}} />
                <div>
                  <p style={{color: '#1e3a8a', fontSize: '16px', fontWeight: '700', marginBottom: '8px'}}>Importante</p>
                  <p style={{color: '#1e3a8a', fontSize: '14px', lineHeight: '1.6', marginBottom: '12px'}}>
                    Todos los documentos deben ser legibles y vigentes. Puedes subirlos en formato PDF o imágenes (JPG, PNG). El tamaño máximo por archivo es de 5MB.
                  </p>
                  <p style={{color: '#1e3a8a', fontSize: '14px', lineHeight: '1.6'}}>
                    Una vez que inicies tu solicitud, podrás subir los documentos de forma digital. Nuestro equipo validará la información en menos de 24 horas.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Tab: Costos */}
          {activeTab === 'costos' && (
            <div style={{maxWidth: '56rem', margin: '0 auto'}}>
              <h2 style={{fontSize: '36px', fontWeight: 'bold', marginBottom: '16px', textAlign: 'center'}}>
                Costos y <span style={{color: '#eab308'}}>Comisiones</span>
              </h2>
              <p style={{color: '#6b7280', fontSize: '18px', textAlign: 'center', marginBottom: '48px'}}>
                Transparencia total en todos los costos asociados
              </p>

              <div style={{backgroundColor: '#fff', borderRadius: '20px', padding: '48px', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)', border: '2px solid #f3f4f6', marginBottom: '32px'}}>
                <div style={{display: 'flex', flexDirection: 'column', gap: '20px'}}>
                  {costos.map((costo, idx) => (
                    <div key={idx} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px', backgroundColor: idx % 2 === 0 ? '#fafafa' : '#fff', borderRadius: '12px', borderLeft: '4px solid #eab308'}}>
                      <span style={{fontSize: '16px', fontWeight: '600', color: '#111827'}}>{costo.concepto}</span>
                      <span style={{fontSize: '18px', fontWeight: 'bold', color: '#ca8a04'}}>{costo.monto}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{backgroundColor: '#f0fdf4', border: '2px solid #86efac', borderRadius: '16px', padding: '32px', marginBottom: '32px'}}>
                <div style={{display: 'flex', gap: '16px', marginBottom: '20px'}}>
                  <FaShieldAlt style={{color: '#16a34a', fontSize: '28px', flexShrink: 0}} />
                  <div>
                    <h3 style={{fontSize: '20px', fontWeight: 'bold', color: '#166534', marginBottom: '8px'}}>Sin Costos Ocultos</h3>
                    <p style={{color: '#15803d', fontSize: '15px', lineHeight: '1.6'}}>
                      En nuestra institución creemos en la transparencia total. Todos los costos están claramente especificados y no existen cargos sorpresa o letras pequeñas.
                    </p>
                  </div>
                </div>
                <ul style={{display: 'flex', flexDirection: 'column', gap: '12px', marginLeft: '44px'}}>
                  <li style={{display: 'flex', alignItems: 'center', gap: '8px', color: '#15803d', fontSize: '14px'}}>
                    <FaCheckCircle style={{color: '#16a34a', fontSize: '16px'}} />
                    Sin cargos por consulta de saldo
                  </li>
                  <li style={{display: 'flex', alignItems: 'center', gap: '8px', color: '#15803d', fontSize: '14px'}}>
                    <FaCheckCircle style={{color: '#16a34a', fontSize: '16px'}} />
                    Sin cargos por pagos en línea
                  </li>
                  <li style={{display: 'flex', alignItems: 'center', gap: '8px', color: '#15803d', fontSize: '14px'}}>
                    <FaCheckCircle style={{color: '#16a34a', fontSize: '16px'}} />
                    Sin cargos por estado de cuenta digital
                  </li>
                </ul>
              </div>

              <div style={{backgroundColor: '#fef3c7', border: '1px solid #fde047', borderRadius: '16px', padding: '24px', display: 'flex', gap: '16px'}}>
                <FaInfoCircle style={{color: '#ca8a04', fontSize: '24px', flexShrink: 0, marginTop: '2px'}} />
                <div>
                  <p style={{color: '#92400e', fontSize: '14px', fontWeight: '600', marginBottom: '8px'}}>CAT Informativo</p>
                  <p style={{color: '#92400e', fontSize: '14px', lineHeight: '1.6'}}>
                    El CAT (Costo Anual Total) promedio para este producto es de <strong>{(credito.tasa_min + 2).toFixed(1)}%</strong> sin IVA. El CAT real será calculado según las condiciones específicas de tu crédito. Fecha de cálculo: 26 de noviembre de 2025.
                  </p>
                </div>
              </div>
            </div>
          )}

        </div>
      </section>

      {/* CTA Final */}
      <section style={{padding: '80px 16px', background: 'linear-gradient(135deg, #000 0%, #1f2937 50%, #000 100%)', color: '#fff'}}>
        <div style={{maxWidth: '56rem', margin: '0 auto', textAlign: 'center'}}>
          <h2 style={{fontSize: '38px', fontWeight: 'bold', marginBottom: '20px'}}>
            ¿Listo para Solicitar tu <span style={{color: '#facc15'}}>Crédito</span>?
          </h2>
          <p style={{fontSize: '18px', color: '#d1d5db', marginBottom: '40px', maxWidth: '42rem', margin: '0 auto 40px'}}>
            Completa tu solicitud en línea en menos de 10 minutos y recibe una respuesta en menos de 24 horas
          </p>
          <div style={{display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap'}}>
            <button 
              onClick={() => window.location.href = '/solicitar-credito'}
              className="btn-primary"
              style={{color: '#000', padding: '18px 40px', borderRadius: '12px', fontWeight: 'bold', background: 'linear-gradient(135deg, #facc15, #eab308)', border: 'none', cursor: 'pointer', fontSize: '17px', display: 'flex', alignItems: 'center', gap: '10px', boxShadow: '0 10px 25px -5px rgba(234, 179, 8, 0.4)'}}
            >
              <span>Solicitar Ahora</span>
              <FaArrowRight />
            </button>
            <button 
              onClick={() => window.location.href = '/contacto'}
              style={{color: '#fff', padding: '18px 40px', borderRadius: '12px', fontWeight: 'bold', background: 'transparent', border: '2px solid #facc15', cursor: 'pointer', fontSize: '17px', transition: 'all 0.3s ease'}}
            >
              Hablar con un Asesor
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DetallesCreditoPage;