import React, { useState, useEffect } from 'react';
import { 
  FaMoneyBillWave, 
  FaHome, 
  FaCar, 
  FaBriefcase,
  FaCheckCircle,
  FaUser,
  FaBuilding,
  FaChevronDown,
  FaArrowRight,
  FaClock,
  FaShieldAlt,
  FaChartLine
} from 'react-icons/fa';

const CreditosPage = () => {
  const [loanAmount, setLoanAmount] = useState(100000);
  const [loanTerm, setLoanTerm] = useState(12);
  const [loanRate, setLoanRate] = useState(12);
  const [selectedType, setSelectedType] = useState(0);
  const [openFaq, setOpenFaq] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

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
      plazo_max: 48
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
      plazo_max: 360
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
      plazo_max: 72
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
      plazo_max: 60
    }
  ];

  const calculateLoan = () => {
    const rate = loanRate / 100 / 12;
    const payment = (loanAmount * rate * Math.pow(1 + rate, loanTerm)) / 
                   (Math.pow(1 + rate, loanTerm) - 1);
    const total = payment * loanTerm;
    return { payment, total };
  };

  const { payment, total } = calculateLoan();

  const faqs = [
    {
      question: '¿Cuánto tiempo tarda la aprobación?',
      answer: 'La aprobación es en menos de 24 horas hábiles. Muchos casos se aprueban en pocas horas.'
    },
    {
      question: '¿Puedo pagar antes sin penalización?',
      answer: 'Sí, todos nuestros créditos permiten pagos anticipados sin ningún tipo de penalización.'
    },
    {
      question: '¿Necesito aval?',
      answer: 'Depende del monto y tipo de crédito. Los créditos personales hasta $100,000 generalmente no requieren aval.'
    }
  ];

  const requisitos_personas = [
    'Ser mayor de 18 años',
    'Identificación oficial vigente (CC/Pasaporte)',
    'Comprobante de domicilio (no mayor a 3 meses)',
    'Comprobante de ingresos (recibos de nómina o declaraciones)',
    'Estado de cuenta bancario (últimos 3 meses)'
  ];

  const requisitos_empresas = [
    'Acta constitutiva y modificaciones',
    'RUT y Constancia de Situación Fiscal',
    'Estados financieros (últimos 2 años)',
    'Identificación del representante legal',
    'Estados de cuenta bancarios (últimos 6 meses)'
  ];

  const steps = [
    { num: 1, title: 'Solicita', desc: 'Completa el formulario en línea en menos de 5 minutos' },
    { num: 2, title: 'Evalúa', desc: 'Analizamos tu perfil crediticio instantáneamente' },
    { num: 3, title: 'Aprueba', desc: 'Recibe respuesta en menos de 24 horas' },
    { num: 4, title: 'Recibe', desc: 'Tu dinero depositado directamente en tu cuenta' }
  ];

  return (
    <div style={{minHeight: '100vh', backgroundColor: '#f9fafb', fontFamily: 'system-ui, -apple-system, sans-serif'}}>
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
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

        @keyframes shimmer {
          0% {
            background-position: -1000px 0;
          }
          100% {
            background-position: 1000px 0;
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out;
        }

        .animate-slideInLeft {
          animation: slideInLeft 0.8s ease-out;
        }

        .credit-card {
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
        }

        .credit-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
          transition: left 0.6s ease;
        }

        .credit-card:hover::before {
          left: 100%;
        }

        .credit-card:hover {
          transform: translateY(-12px);
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.2);
        }

        .credit-card:hover .credit-icon {
          transform: scale(1.2) rotate(5deg);
        }

        .credit-icon {
          transition: all 0.4s ease;
        }

        .step-circle {
          transition: all 0.3s ease;
        }

        .step-item:hover .step-circle {
          transform: scale(1.15);
          box-shadow: 0 15px 35px -5px rgba(234, 179, 8, 0.5);
        }

        .requirement-card {
          transition: all 0.3s ease;
        }

        .requirement-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px -10px rgba(0, 0, 0, 0.15);
        }

        .calculator-card {
          animation: scaleIn 0.6s ease-out;
          transition: all 0.3s ease;
        }

        .slider-input {
          -webkit-appearance: none;
          appearance: none;
          width: 100%;
          height: 10px;
          border-radius: 5px;
          background: linear-gradient(to right, #eab308 0%, #eab308 50%, #e5e7eb 50%, #e5e7eb 100%);
          outline: none;
          transition: all 0.3s ease;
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

        .slider-input::-moz-range-thumb {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: linear-gradient(135deg, #facc15, #eab308);
          cursor: pointer;
          border: none;
          box-shadow: 0 4px 12px rgba(234, 179, 8, 0.4);
          transition: all 0.2s ease;
        }

        .slider-input::-moz-range-thumb:hover {
          transform: scale(1.2);
          box-shadow: 0 6px 16px rgba(234, 179, 8, 0.6);
        }

        .faq-item {
          transition: all 0.3s ease;
        }

        .faq-item:hover {
          box-shadow: 0 8px 20px -5px rgba(0, 0, 0, 0.15);
        }

        .faq-arrow {
          transition: transform 0.3s ease;
        }

        .faq-answer {
          animation: fadeInUp 0.3s ease-out;
        }

        .btn-primary {
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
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

        .btn-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 35px -5px rgba(234, 179, 8, 0.5);
        }

        .benefit-check {
          transition: all 0.2s ease;
        }

        .benefit-item:hover .benefit-check {
          transform: scale(1.2);
        }

        select:focus {
          outline: none;
          border-color: #eab308 !important;
          box-shadow: 0 0 0 3px rgba(234, 179, 8, 0.1);
        }

        .floating-icon {
          animation: float 3s ease-in-out infinite;
        }

        .stat-badge {
          transition: all 0.3s ease;
        }

        .stat-badge:hover {
          transform: scale(1.1);
        }
      `}</style>

      {/* Hero Section */}
      <section style={{background: 'linear-gradient(135deg, #000 0%, #1f2937 50%, #000 100%)', color: '#fff', padding: '80px 16px', position: 'relative', overflow: 'hidden'}}>
        <div style={{maxWidth: '80rem', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1}}>
          <h1 className="animate-fadeInUp" style={{fontSize: '56px', fontWeight: 'bold', marginBottom: '24px', lineHeight: '1.2'}}>
            Créditos <span style={{color: '#facc15', textShadow: '0 0 30px rgba(250, 204, 21, 0.5)'}}>a tu Medida</span>
          </h1>
          <p className="animate-fadeInUp" style={{fontSize: '22px', color: '#d1d5db', maxWidth: '48rem', margin: '0 auto', animationDelay: '0.2s'}}>
            Financiamiento rápido, seguro y con las mejores tasas del mercado
          </p>
          <div style={{display: 'flex', justifyContent: 'center', gap: '32px', marginTop: '40px', flexWrap: 'wrap'}}>
            <div className="stat-badge" style={{textAlign: 'center'}}>
              <FaClock style={{fontSize: '32px', color: '#facc15', marginBottom: '8px'}} />
              <p style={{fontSize: '14px', color: '#d1d5db'}}>Aprobación en 24h</p>
            </div>
            <div className="stat-badge" style={{textAlign: 'center'}}>
              <FaShieldAlt style={{fontSize: '32px', color: '#facc15', marginBottom: '8px'}} />
              <p style={{fontSize: '14px', color: '#d1d5db'}}>100% Seguro</p>
            </div>
            <div className="stat-badge" style={{textAlign: 'center'}}>
              <FaChartLine style={{fontSize: '32px', color: '#facc15', marginBottom: '8px'}} />
              <p style={{fontSize: '14px', color: '#d1d5db'}}>Mejores Tasas</p>
            </div>
          </div>
        </div>
        <div style={{position: 'absolute', top: '20%', left: '10%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(250, 204, 21, 0.1) 0%, transparent 70%)', borderRadius: '50%'}}></div>
        <div style={{position: 'absolute', bottom: '20%', right: '10%', width: '200px', height: '200px', background: 'radial-gradient(circle, rgba(250, 204, 21, 0.08) 0%, transparent 70%)', borderRadius: '50%'}}></div>
      </section>

      {/* Tipos de Crédito */}
      <section style={{padding: '80px 16px', backgroundColor: '#f9fafb'}}>
        <div style={{maxWidth: '80rem', margin: '0 auto'}}>
          <div style={{textAlign: 'center', marginBottom: '64px'}}>
            <h2 style={{fontSize: '42px', fontWeight: 'bold', marginBottom: '20px'}}>
              Elige el <span style={{color: '#eab308'}}>Crédito</span> Perfecto para Ti
            </h2>
            <p style={{color: '#4b5563', fontSize: '19px'}}>Soluciones financieras adaptadas a tus necesidades</p>
          </div>

          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px'}}>
            {tiposCredito.map((tipo, index) => (
              <div key={tipo.id} className="credit-card" style={{backgroundColor: '#fff', borderRadius: '20px', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)', overflow: 'hidden', border: '2px solid #f3f4f6'}}>
                <div style={{padding: '32px', background: 'linear-gradient(135deg, #facc15 0%, #eab308 100%)', position: 'relative'}}>
                  <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                    <div>
                      <h3 style={{fontSize: '26px', fontWeight: 'bold', color: '#000', marginBottom: '8px'}}>{tipo.nombre}</h3>
                      <p style={{color: '#000', fontSize: '15px', opacity: 0.9}}>{tipo.descripcion}</p>
                    </div>
                    <div className="credit-icon floating-icon" style={{fontSize: '48px', color: '#000', opacity: 0.9}}>
                      {tipo.icon}
                    </div>
                  </div>
                </div>
                
                <div style={{padding: '32px'}}>
                  <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '28px'}}>
                    <div style={{borderLeft: '4px solid #eab308', paddingLeft: '16px'}}>
                      <p style={{fontSize: '13px', color: '#6b7280', marginBottom: '4px', fontWeight: '600'}}>Tasa desde</p>
                      <p style={{fontSize: '28px', fontWeight: 'bold', color: '#ca8a04'}}>{tipo.tasa_min.toFixed(1)}%</p>
                    </div>
                    <div style={{borderLeft: '4px solid #eab308', paddingLeft: '16px'}}>
                      <p style={{fontSize: '13px', color: '#6b7280', marginBottom: '4px', fontWeight: '600'}}>Hasta</p>
                      <p style={{fontSize: '28px', fontWeight: 'bold', color: '#ca8a04'}}>${(tipo.monto_max/1000)}K</p>
                    </div>
                  </div>
                  
                  <div style={{display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '28px'}}>
                    <div className="benefit-item" style={{display: 'flex', alignItems: 'center'}}>
                      <FaCheckCircle className="benefit-check" style={{color: '#16a34a', marginRight: '12px', fontSize: '18px', flexShrink: 0}} />
                      <span style={{fontSize: '14px', color: '#4b5563'}}>Monto: ${tipo.monto_min.toLocaleString()} - ${tipo.monto_max.toLocaleString()}</span>
                    </div>
                    <div className="benefit-item" style={{display: 'flex', alignItems: 'center'}}>
                      <FaCheckCircle className="benefit-check" style={{color: '#16a34a', marginRight: '12px', fontSize: '18px', flexShrink: 0}} />
                      <span style={{fontSize: '14px', color: '#4b5563'}}>Plazo: {tipo.plazo_min} - {tipo.plazo_max} meses</span>
                    </div>
                    <div className="benefit-item" style={{display: 'flex', alignItems: 'center'}}>
                      <FaCheckCircle className="benefit-check" style={{color: '#16a34a', marginRight: '12px', fontSize: '18px', flexShrink: 0}} />
                      <span style={{fontSize: '14px', color: '#4b5563'}}>Tasa: {tipo.tasa_min.toFixed(1)}% - {tipo.tasa_max.toFixed(1)}% anual</span>
                    </div>
                    <div className="benefit-item" style={{display: 'flex', alignItems: 'center'}}>
                      <FaCheckCircle className="benefit-check" style={{color: '#16a34a', marginRight: '12px', fontSize: '18px', flexShrink: 0}} />
                      <span style={{fontSize: '14px', color: '#4b5563'}}>Aprobación en 24 horas</span>
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => window.location.href = `/detalles-credito?tipo=${tipo.id}`}
                    className="btn-primary"
                    style={{color: '#000', padding: '14px 28px', borderRadius: '12px', fontWeight: 'bold', background: 'linear-gradient(135deg, #facc15, #eab308)', border: 'none', width: '100%', cursor: 'pointer', fontSize: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'}}
                  >
                    <span>Solicitar Ahora</span>
                    <FaArrowRight style={{fontSize: '14px'}} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proceso de Solicitud */}
      <section style={{padding: '80px 16px', backgroundColor: '#fff'}}>
        <div style={{maxWidth: '80rem', margin: '0 auto'}}>
          <div style={{textAlign: 'center', marginBottom: '64px'}}>
            <h2 style={{fontSize: '42px', fontWeight: 'bold', marginBottom: '20px'}}>
              Proceso <span style={{color: '#eab308'}}>Simple y Rápido</span>
            </h2>
            <p style={{color: '#4b5563', fontSize: '19px'}}>En solo 4 pasos obtén tu crédito aprobado</p>
          </div>

          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '40px'}}>
            {steps.map((step, index) => (
              <div key={step.num} className="step-item" style={{textAlign: 'center'}}>
                <div className="step-circle" style={{width: '90px', height: '90px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', color: '#000', fontSize: '28px', fontWeight: 'bold', background: 'linear-gradient(135deg, #facc15, #eab308)', boxShadow: '0 10px 25px -5px rgba(234, 179, 8, 0.4)', border: '4px solid #fef3c7'}}>
                  {step.num}
                </div>
                <h3 style={{fontSize: '20px', fontWeight: 'bold', marginBottom: '12px', color: '#111827'}}>{step.title}</h3>
                <p style={{color: '#6b7280', fontSize: '15px', lineHeight: '1.6'}}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Requisitos */}
      <section style={{padding: '80px 16px', backgroundColor: '#f9fafb'}}>
        <div style={{maxWidth: '80rem', margin: '0 auto'}}>
          <div style={{textAlign: 'center', marginBottom: '64px'}}>
            <h2 style={{fontSize: '42px', fontWeight: 'bold', marginBottom: '20px'}}>
              Requisitos <span style={{color: '#eab308'}}>Generales</span>
            </h2>
            <p style={{color: '#4b5563', fontSize: '19px'}}>Documentación necesaria según tu perfil</p>
          </div>

          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px'}}>
            <div className="requirement-card" style={{backgroundColor: '#fff', borderRadius: '20px', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)', padding: '40px', border: '2px solid #f3f4f6'}}>
              <div style={{display: 'flex', alignItems: 'center', marginBottom: '28px'}}>
                <div style={{width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #facc15, #eab308)', marginRight: '16px'}}>
                  <FaUser style={{fontSize: '28px', color: '#000'}} />
                </div>
                <h3 style={{fontSize: '24px', fontWeight: 'bold', color: '#111827'}}>Para Personas Físicas</h3>
              </div>
              <ul style={{display: 'flex', flexDirection: 'column', gap: '14px'}}>
                {requisitos_personas.map((req, idx) => (
                  <li key={idx} className="benefit-item" style={{display: 'flex', alignItems: 'flex-start'}}>
                    <FaCheckCircle className="benefit-check" style={{color: '#16a34a', marginRight: '12px', marginTop: '4px', fontSize: '16px', flexShrink: 0}} />
                    <span style={{fontSize: '15px', color: '#4b5563', lineHeight: '1.5'}}>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="requirement-card" style={{backgroundColor: '#fff', borderRadius: '20px', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)', padding: '40px', border: '2px solid #f3f4f6'}}>
              <div style={{display: 'flex', alignItems: 'center', marginBottom: '28px'}}>
                <div style={{width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #facc15, #eab308)', marginRight: '16px'}}>
                  <FaBuilding style={{fontSize: '28px', color: '#000'}} />
                </div>
                <h3 style={{fontSize: '24px', fontWeight: 'bold', color: '#111827'}}>Para Personas Jurídicas</h3>
              </div>
              <ul style={{display: 'flex', flexDirection: 'column', gap: '14px'}}>
                {requisitos_empresas.map((req, idx) => (
                  <li key={idx} className="benefit-item" style={{display: 'flex', alignItems: 'flex-start'}}>
                    <FaCheckCircle className="benefit-check" style={{color: '#16a34a', marginRight: '12px', marginTop: '4px', fontSize: '16px', flexShrink: 0}} />
                    <span style={{fontSize: '15px', color: '#4b5563', lineHeight: '1.5'}}>{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Calculadora */}
      <section style={{padding: '80px 16px', backgroundColor: '#fff'}}>
        <div style={{maxWidth: '60rem', margin: '0 auto'}}>
          <div style={{textAlign: 'center', marginBottom: '64px'}}>
            <h2 style={{fontSize: '42px', fontWeight: 'bold', marginBottom: '20px'}}>
              Calculadora de <span style={{color: '#eab308'}}>Crédito</span>
            </h2>
            <p style={{color: '#4b5563', fontSize: '19px'}}>Simula tu crédito y conoce tu pago mensual</p>
          </div>

          <div className="calculator-card" style={{borderRadius: '24px', boxShadow: '0 20px 50px -10px rgba(0, 0, 0, 0.15)', padding: '48px', border: '2px solid #facc15', background: 'linear-gradient(to bottom right, #ffffff, #fefce8)'}}>
            <div style={{display: 'flex', flexDirection: 'column', gap: '32px'}}>
              <div>
                <label style={{display: 'block', color: '#1f2937', fontWeight: '700', marginBottom: '12px', fontSize: '16px'}}>Tipo de Crédito</label>
                <select 
                  value={selectedType}
                  onChange={(e) => setSelectedType(Number(e.target.value))}
                  style={{width: '100%', padding: '14px 18px', border: '2px solid #e5e7eb', borderRadius: '12px', fontSize: '15px', boxSizing: 'border-box', fontWeight: '500', backgroundColor: '#fff', cursor: 'pointer', transition: 'all 0.2s ease'}}
                >
                  {tiposCredito.map((tipo, idx) => (
                    <option key={tipo.id} value={idx}>{tipo.nombre}</option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{display: 'block', color: '#1f2937', fontWeight: '700', marginBottom: '12px', fontSize: '16px'}}>Monto del Crédito</label>
                <input 
                  type="range" 
                  min="5000" 
                  max="1000000" 
                  value={loanAmount}
                  step="5000"
                  onChange={(e) => setLoanAmount(Number(e.target.value))}
                  className="slider-input"
                  style={{width: '100%', marginBottom: '12px'}}
                />
                <div style={{fontSize: '38px', fontWeight: 'bold', color: '#ca8a04', textAlign: 'center'}}>
                  ${loanAmount.toLocaleString()}
                </div>
              </div>

              <div>
                <label style={{display: 'block', color: '#1f2937', fontWeight: '700', marginBottom: '12px', fontSize: '16px'}}>Plazo (meses)</label>
                <input 
                  type="range" 
                  min="6" 
                  max="60" 
                  value={loanTerm}
                  step="6"
                  onChange={(e) => setLoanTerm(Number(e.target.value))}
                  className="slider-input"
                  style={{width: '100%', marginBottom: '12px'}}
                />
                <div style={{fontSize: '38px', fontWeight: 'bold', color: '#ca8a04', textAlign: 'center'}}>
                  {loanTerm} meses
                </div>
              </div>

              <div>
                <label style={{display: 'block', color: '#1f2937', fontWeight: '700', marginBottom: '12px', fontSize: '16px'}}>Tasa de Interés Anual</label>
                <input 
                  type="range" 
                  min="8" 
                  max="24" 
                  value={loanRate}
                  step="0.5"
                  onChange={(e) => setLoanRate(Number(e.target.value))}
                  className="slider-input"
                  style={{width: '100%', marginBottom: '12px'}}
                />
                <div style={{fontSize: '38px', fontWeight: 'bold', color: '#ca8a04', textAlign: 'center'}}>
                  {loanRate.toFixed(1)}%
                </div>
              </div>

              <div style={{background: 'linear-gradient(135deg, #000 0%, #1f2937 100%)', color: '#fff', padding: '40px', borderRadius: '16px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', boxShadow: '0 15px 35px -5px rgba(0, 0, 0, 0.3)'}}>
                <div style={{textAlign: 'center'}}>
                  <p style={{fontSize: '14px', color: '#facc15', marginBottom: '12px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px'}}>Pago Mensual</p>
                  <p style={{fontSize: '42px', fontWeight: 'bold'}}>${Math.round(payment).toLocaleString()}</p>
                </div>
                <div style={{textAlign: 'center'}}>
                  <p style={{fontSize: '14px', color: '#facc15', marginBottom: '12px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px'}}>Total a Pagar</p>
                  <p style={{fontSize: '42px', fontWeight: 'bold'}}>${Math.round(total).toLocaleString()}</p>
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
      </section>

      {/* FAQ */}
      <section style={{padding: '80px 16px', backgroundColor: '#f9fafb'}}>
        <div style={{maxWidth: '56rem', margin: '0 auto'}}>
          <div style={{textAlign: 'center', marginBottom: '64px'}}>
            <h2 style={{fontSize: '42px', fontWeight: 'bold', marginBottom: '20px'}}>
              Preguntas <span style={{color: '#eab308'}}>Frecuentes</span>
            </h2>
            <p style={{color: '#4b5563', fontSize: '19px'}}>Resolvemos tus dudas más comunes</p>
          </div>

          <div style={{display: 'flex', flexDirection: 'column', gap: '20px'}}>
            {faqs.map((faq, idx) => (
              <div key={idx} className="faq-item" style={{backgroundColor: '#fff', borderRadius: '16px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', overflow: 'hidden', border: '2px solid #f3f4f6'}}>
                <button 
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  style={{width: '100%', padding: '24px 28px', textAlign: 'left', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: 'none', backgroundColor: 'transparent', cursor: 'pointer', fontSize: '17px'}}
                >
                  <span style={{fontWeight: '700', color: '#111827'}}>{faq.question}</span>
                  <FaChevronDown 
                    className="faq-arrow" 
                    style={{
                      fontSize: '18px', 
                      color: '#eab308',
                      transform: openFaq === idx ? 'rotate(180deg)' : 'rotate(0deg)'
                    }} 
                  />
                </button>
                {openFaq === idx && (
                  <div className="faq-answer" style={{paddingLeft: '28px', paddingRight: '28px', paddingBottom: '24px', borderTop: '1px solid #f3f4f6', paddingTop: '20px'}}>
                    <p style={{color: '#6b7280', lineHeight: '1.7', fontSize: '15px'}}>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default CreditosPage;