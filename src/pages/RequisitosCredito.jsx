import React, { useState } from 'react';
import { CheckCircle, XCircle, AlertCircle, FileText, User, CreditCard, Home, Briefcase, DollarSign, Phone, Clock, ArrowRight, HelpCircle, TrendingUp, Shield, Target, Award } from 'lucide-react';

const RequisitosCreditoPage = () => {
  const [tipoCredito, setTipoCredito] = useState('personal');
  const [expandedFaq, setExpandedFaq] = useState(null);

  const requisitosPersonal = [
    {
      icono: <User size={24} />,
      titulo: 'Identificación Oficial Vigente',
      descripcion: 'INE, Pasaporte o Cédula Profesional con fotografía',
      obligatorio: true
    },
    {
      icono: <FileText size={24} />,
      titulo: 'Comprobante de Domicilio',
      descripcion: 'Recibo de luz, agua, teléfono o estado de cuenta (máximo 3 meses)',
      obligatorio: true
    },
    {
      icono: <DollarSign size={24} />,
      titulo: 'Comprobante de Ingresos',
      descripcion: 'Últimos 3 recibos de nómina o estados de cuenta bancarios',
      obligatorio: true
    },
    {
      icono: <CreditCard size={24} />,
      titulo: 'Estado de Cuenta Bancario',
      descripcion: 'Últimos 3 meses de tu cuenta principal',
      obligatorio: true
    },
    {
      icono: <Phone size={24} />,
      titulo: 'Referencias Personales',
      descripcion: '2 referencias con nombre completo, teléfono y relación',
      obligatorio: true
    },
    {
      icono: <FileText size={24} />,
      titulo: 'RFC',
      descripcion: 'Constancia de situación fiscal actualizada',
      obligatorio: false
    }
  ];

  const requisitosNomina = [
    {
      icono: <User size={24} />,
      titulo: 'Identificación Oficial',
      descripcion: 'INE, Pasaporte vigente o Cédula Profesional',
      obligatorio: true
    },
    {
      icono: <FileText size={24} />,
      titulo: 'Comprobante de Domicilio',
      descripcion: 'No mayor a 3 meses',
      obligatorio: true
    },
    {
      icono: <Briefcase size={24} />,
      titulo: 'Recibos de Nómina',
      descripcion: 'Últimos 3 recibos de nómina consecutivos',
      obligatorio: true
    },
    {
      icono: <CreditCard size={24} />,
      titulo: 'Estado de Cuenta',
      descripcion: 'Donde recibes tu nómina (últimos 3 meses)',
      obligatorio: true
    },
    {
      icono: <Briefcase size={24} />,
      titulo: 'Carta Laboral',
      descripcion: 'Constancia de empleo actualizada con antigüedad',
      obligatorio: true
    }
  ];

  const requisitosPyme = [
    {
      icono: <Briefcase size={24} />,
      titulo: 'Acta Constitutiva',
      descripcion: 'Documento de constitución de la empresa',
      obligatorio: true
    },
    {
      icono: <FileText size={24} />,
      titulo: 'RFC de la Empresa',
      descripcion: 'Cédula fiscal vigente',
      obligatorio: true
    },
    {
      icono: <User size={24} />,
      titulo: 'Identificación del Representante',
      descripcion: 'INE o Pasaporte del representante legal',
      obligatorio: true
    },
    {
      icono: <FileText size={24} />,
      titulo: 'Poder Notarial',
      descripcion: 'Acreditación de facultades del representante',
      obligatorio: true
    },
    {
      icono: <Home size={24} />,
      titulo: 'Comprobante de Domicilio Fiscal',
      descripcion: 'De la empresa, no mayor a 3 meses',
      obligatorio: true
    },
    {
      icono: <CreditCard size={24} />,
      titulo: 'Estados de Cuenta Bancarios',
      descripcion: 'Últimos 6 meses de la cuenta empresarial',
      obligatorio: true
    },
    {
      icono: <FileText size={24} />,
      titulo: 'Estados Financieros',
      descripcion: 'Balance general y estado de resultados (últimos 2 años)',
      obligatorio: true
    },
    {
      icono: <FileText size={24} />,
      titulo: 'Declaraciones Fiscales',
      descripcion: 'Últimas 12 declaraciones mensuales y anual',
      obligatorio: true
    }
  ];

  const requisitosHipotecario = [
    {
      icono: <User size={24} />,
      titulo: 'Identificación Oficial',
      descripcion: 'INE, Pasaporte vigente o Cédula Profesional',
      obligatorio: true
    },
    {
      icono: <FileText size={24} />,
      titulo: 'Comprobante de Domicilio',
      descripcion: 'Actual y no mayor a 3 meses',
      obligatorio: true
    },
    {
      icono: <DollarSign size={24} />,
      titulo: 'Comprobantes de Ingresos',
      descripcion: 'Últimos 6 meses (nómina o declaraciones)',
      obligatorio: true
    },
    {
      icono: <CreditCard size={24} />,
      titulo: 'Estados de Cuenta Bancarios',
      descripcion: 'Últimos 6 meses de todas tus cuentas',
      obligatorio: true
    },
    {
      icono: <Home size={24} />,
      titulo: 'Avalúo de la Propiedad',
      descripcion: 'Realizado por perito autorizado (lo coordinamos nosotros)',
      obligatorio: true
    },
    {
      icono: <FileText size={24} />,
      titulo: 'Escrituras de la Propiedad',
      descripcion: 'Certificado de libertad de gravamen',
      obligatorio: true
    },
    {
      icono: <FileText size={24} />,
      titulo: 'RFC y CURP',
      descripcion: 'De todos los solicitantes',
      obligatorio: true
    },
    {
      icono: <Phone size={24} />,
      titulo: 'Referencias',
      descripcion: '3 referencias personales con datos de contacto',
      obligatorio: true
    }
  ];

  const requisitosGenerales = [
    { titulo: 'Ser mayor de 18 años y menor de 70 años', cumple: true },
    { titulo: 'Residir en México', cumple: true },
    { titulo: 'Tener historial crediticio positivo', cumple: true },
    { titulo: 'Contar con ingresos comprobables', cumple: true },
    { titulo: 'No estar en Buró de Crédito con calificación D o E', cumple: true }
  ];

  const procesoPaso = [
    {
      numero: '1',
      titulo: 'Solicitud',
      descripcion: 'Completa el formulario en línea con tus datos básicos',
      tiempo: '5 min'
    },
    {
      numero: '2',
      titulo: 'Documentación',
      descripcion: 'Sube los documentos requeridos digitalmente',
      tiempo: '15 min'
    },
    {
      numero: '3',
      titulo: 'Análisis',
      descripcion: 'Evaluamos tu capacidad de pago y perfil crediticio',
      tiempo: '24-48 hrs'
    },
    {
      numero: '4',
      titulo: 'Aprobación',
      descripcion: 'Recibes respuesta y condiciones del crédito',
      tiempo: '1-3 días'
    },
    {
      numero: '5',
      titulo: 'Dispersión',
      descripcion: 'Firma digital y recibe tu dinero en tu cuenta',
      tiempo: '24 hrs'
    }
  ];

  const tiposCredito = [
    {
      id: 'personal',
      nombre: 'Crédito Personal',
      descripcion: 'Para gastos personales sin comprobar destino',
      icono: <CreditCard size={40} />,
      montoMin: '$5,000',
      montoMax: '$500,000',
      plazo: '12 a 84 meses'
    },
    {
      id: 'nomina',
      nombre: 'Crédito de Nómina',
      descripcion: 'Para empleados con descuento vía nómina',
      icono: <Briefcase size={40} />,
      montoMin: '$10,000',
      montoMax: '$300,000',
      plazo: '12 a 60 meses'
    },
    {
      id: 'pyme',
      nombre: 'Crédito PyME',
      descripcion: 'Para empresas que buscan capital de trabajo',
      icono: <TrendingUp size={40} />,
      montoMin: '$50,000',
      montoMax: '$5,000,000',
      plazo: '12 a 120 meses'
    },
    {
      id: 'hipotecario',
      nombre: 'Crédito Hipotecario',
      descripcion: 'Para compra de vivienda o terreno',
      icono: <Home size={40} />,
      montoMin: '$300,000',
      montoMax: '$10,000,000',
      plazo: '5 a 30 años'
    }
  ];

  const faqs = [
    {
      pregunta: '¿Qué pasa si estoy en Buró de Crédito?',
      respuesta: 'Evaluamos cada caso individualmente. Si tienes historial en Buró pero tu calificación es A, B o C, aún puedes ser elegible. Una calificación D o E reduce significativamente las posibilidades de aprobación.'
    },
    {
      pregunta: '¿Cuánto tiempo tarda la aprobación?',
      respuesta: 'Para créditos personales y de nómina, la respuesta suele ser en 24-48 horas. Para créditos PyME e hipotecarios, el proceso puede tardar de 3 a 7 días hábiles debido al análisis más detallado.'
    },
    {
      pregunta: '¿Puedo solicitar sin comprobante de ingresos?',
      respuesta: 'No. Todos nuestros créditos requieren comprobación de ingresos para garantizar que puedas cumplir con los pagos. Esto nos permite ofrecerte las mejores condiciones.'
    },
    {
      pregunta: '¿Necesito aval o garantía?',
      respuesta: 'Para créditos personales y de nómina generalmente no. Para créditos PyME mayores a $500,000 y créditos hipotecarios sí se requieren garantías.'
    },
    {
      pregunta: '¿Puedo hacer pagos anticipados sin penalización?',
      respuesta: 'Sí, puedes realizar pagos anticipados o liquidar tu crédito sin ninguna comisión adicional.'
    }
  ];

  const getRequisitos = () => {
    switch(tipoCredito) {
      case 'personal': return requisitosPersonal;
      case 'nomina': return requisitosNomina;
      case 'pyme': return requisitosPyme;
      case 'hipotecario': return requisitosHipotecario;
      default: return requisitosPersonal;
    }
  };

  const requisitosActuales = getRequisitos();
  const creditoSeleccionado = tiposCredito.find(c => c.id === tipoCredito);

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
        
        @keyframes slideInRight {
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
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.8;
          }
        }
        
        .fade-in-up {
          animation: fadeInUp 0.6s ease-out forwards;
        }
        
        .slide-in-right {
          animation: slideInRight 0.5s ease-out forwards;
        }
        
        .scale-in {
          animation: scaleIn 0.4s ease-out forwards;
        }
        
        .card-hover {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .card-hover:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px -10px rgba(0, 0, 0, 0.15);
        }
        
        .button-hover {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
        }
        
        .button-hover::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 0;
          height: 0;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.2);
          transform: translate(-50%, -50%);
          transition: width 0.6s, height 0.6s;
        }
        
        .button-hover:hover::before {
          width: 300px;
          height: 300px;
        }
        
        .button-hover:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px -5px rgba(234, 179, 8, 0.5);
        }
        
        .icon-container {
          transition: all 0.3s ease;
        }
        
        .icon-container:hover {
          transform: rotate(5deg) scale(1.1);
        }
        
        input[type="range"] {
          -webkit-appearance: none;
          appearance: none;
          background: transparent;
          cursor: pointer;
        }
        
        input[type="range"]::-webkit-slider-track {
          background: #e5e7eb;
          height: 8px;
          border-radius: 4px;
        }
        
        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          background: linear-gradient(135deg, #facc15, #eab308);
          height: 24px;
          width: 24px;
          border-radius: 50%;
          border: 3px solid #fff;
          box-shadow: 0 4px 8px rgba(234, 179, 8, 0.4);
          margin-top: -8px;
        }
        
        input[type="range"]::-moz-range-track {
          background: #e5e7eb;
          height: 8px;
          border-radius: 4px;
        }
        
        input[type="range"]::-moz-range-thumb {
          background: linear-gradient(135deg, #facc15, #eab308);
          height: 24px;
          width: 24px;
          border-radius: 50%;
          border: 3px solid #fff;
          box-shadow: 0 4px 8px rgba(234, 179, 8, 0.4);
        }
      `}</style>

      {/* Hero Section */}
      <section style={{background: 'linear-gradient(135deg, #000 0%, #1f2937 50%, #000 100%)', color: '#fff', padding: '80px 16px', textAlign: 'center', position: 'relative', overflow: 'hidden'}}>
        <div style={{position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'radial-gradient(circle at 30% 50%, rgba(234, 179, 8, 0.1) 0%, transparent 50%)', pointerEvents: 'none'}} />
        <div style={{maxWidth: '80rem', margin: '0 auto', position: 'relative', zIndex: 1}} className="fade-in-up">
          <h1 style={{fontSize: '56px', fontWeight: '800', marginBottom: '24px', letterSpacing: '-1px'}}>
            Requisitos para tu <span style={{color: '#facc15', textShadow: '0 0 30px rgba(250, 204, 21, 0.3)'}}>Crédito</span>
          </h1>
          <p style={{fontSize: '22px', color: '#d1d5db', maxWidth: '48rem', margin: '0 auto', lineHeight: '1.6', fontWeight: '300'}}>
            Todo lo que necesitas saber para solicitar tu crédito
          </p>
        </div>
      </section>

      {/* Selector de Tipo de Crédito */}
      <section style={{padding: '64px 16px', backgroundColor: '#fff'}}>
        <div style={{maxWidth: '80rem', margin: '0 auto'}}>
          <div style={{textAlign: 'center', marginBottom: '48px'}} className="fade-in-up">
            <h2 style={{fontSize: '36px', fontWeight: 'bold', marginBottom: '16px', color: '#111827'}}>
              ¿Qué tipo de crédito necesitas?
            </h2>
            <p style={{color: '#6b7280', fontSize: '18px'}}>Selecciona el crédito que se ajuste a tus necesidades</p>
          </div>

          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px'}}>
            {tiposCredito.map((credito) => (
              <button
                key={credito.id}
                onClick={() => setTipoCredito(credito.id)}
                className="card-hover scale-in"
                style={{
                  padding: '32px 24px',
                  borderRadius: '16px',
                  border: tipoCredito === credito.id ? '3px solid #eab308' : '2px solid #e5e7eb',
                  backgroundColor: tipoCredito === credito.id ? '#fffbeb' : '#fff',
                  cursor: 'pointer',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  textAlign: 'left',
                  boxShadow: tipoCredito === credito.id ? '0 10px 40px -10px rgba(234, 179, 8, 0.4)' : '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}
              >
                <div className="icon-container" style={{display: 'inline-block', marginBottom: '16px', color: tipoCredito === credito.id ? '#ca8a04' : '#6b7280'}}>
                  {credito.icono}
                </div>
                <h3 style={{fontSize: '20px', fontWeight: 'bold', marginBottom: '10px', color: '#111827'}}>
                  {credito.nombre}
                </h3>
                <p style={{fontSize: '14px', color: '#6b7280', marginBottom: '20px', lineHeight: '1.6'}}>
                  {credito.descripcion}
                </p>
                <div style={{display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13px', color: '#4b5563'}}>
                  <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
                    <DollarSign size={16} style={{color: '#16a34a'}} />
                    <span>Monto: {credito.montoMin} - {credito.montoMax}</span>
                  </div>
                  <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
                    <Clock size={16} style={{color: '#2563eb'}} />
                    <span>Plazo: {credito.plazo}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Banner del Crédito Seleccionado */}
      {creditoSeleccionado && (
        <section style={{padding: '40px 16px', background: 'linear-gradient(135deg, #facc15 0%, #eab308 100%)', boxShadow: '0 4px 20px rgba(234, 179, 8, 0.3)'}}>
          <div style={{maxWidth: '56rem', margin: '0 auto', textAlign: 'center'}}>
            <h3 style={{fontSize: '28px', fontWeight: 'bold', color: '#000', marginBottom: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px'}}>
              {creditoSeleccionado.icono}
              {creditoSeleccionado.nombre}
            </h3>
            <p style={{color: '#000', fontSize: '17px', fontWeight: '500'}}>
              Requisitos específicos para este tipo de crédito
            </p>
          </div>
        </section>
      )}

      {/* Documentos Requeridos */}
      <section style={{padding: '80px 16px', backgroundColor: '#f9fafb'}}>
        <div style={{maxWidth: '80rem', margin: '0 auto'}}>
          <div style={{textAlign: 'center', marginBottom: '64px'}} className="fade-in-up">
            <h2 style={{fontSize: '42px', fontWeight: 'bold', marginBottom: '20px', color: '#111827'}}>
              Documentos <span style={{background: 'linear-gradient(to right, #eab308, #f59e0b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>Requeridos</span>
            </h2>
            <p style={{color: '#6b7280', fontSize: '19px'}}>
              Prepara estos documentos para agilizar tu solicitud
            </p>
          </div>

          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px'}}>
            {requisitosActuales.map((req, idx) => (
              <div 
                key={idx}
                className="card-hover"
                style={{
                  backgroundColor: '#fff',
                  borderRadius: '16px',
                  padding: '32px',
                  boxShadow: '0 4px 20px -2px rgba(0, 0, 0, 0.08)',
                  border: req.obligatorio ? '2px solid #fef3c7' : '2px solid #f3f4f6',
                  position: 'relative',
                  animationDelay: `${idx * 0.1}s`,
                  animationFillMode: 'both'
                }}
              >
                {req.obligatorio && (
                  <div style={{
                    position: 'absolute',
                    top: '16px',
                    right: '16px',
                    backgroundColor: '#dc2626',
                    color: '#fff',
                    fontSize: '10px',
                    fontWeight: 'bold',
                    padding: '6px 12px',
                    borderRadius: '20px',
                    letterSpacing: '0.5px',
                    boxShadow: '0 4px 12px rgba(220, 38, 38, 0.3)'
                  }}>
                    OBLIGATORIO
                  </div>
                )}
                
                <div className="icon-container" style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '16px',
                  background: 'linear-gradient(135deg, #facc15 0%, #eab308 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '20px',
                  color: '#000',
                  boxShadow: '0 8px 20px rgba(234, 179, 8, 0.3)'
                }}>
                  {req.icono}
                </div>

                <h3 style={{fontSize: '20px', fontWeight: 'bold', marginBottom: '12px', color: '#111827'}}>
                  {req.titulo}
                </h3>
                <p style={{fontSize: '15px', color: '#6b7280', lineHeight: '1.7'}}>
                  {req.descripcion}
                </p>
              </div>
            ))}
          </div>

          <div style={{
            backgroundColor: '#eff6ff',
            border: '2px solid #3b82f6',
            borderRadius: '16px',
            padding: '32px',
            marginTop: '48px',
            display: 'flex',
            gap: '20px',
            alignItems: 'flex-start',
            boxShadow: '0 4px 20px rgba(59, 130, 246, 0.15)'
          }} className="scale-in">
            <AlertCircle size={28} style={{color: '#2563eb', flexShrink: 0, marginTop: '2px'}} />
            <div>
              <h4 style={{fontWeight: 'bold', marginBottom: '12px', color: '#1e40af', fontSize: '18px'}}>Importante</h4>
              <p style={{fontSize: '15px', color: '#1e40af', lineHeight: '1.7'}}>
                Todos los documentos deben estar vigentes, ser legibles y coincidir con la información proporcionada en tu solicitud. 
                Los documentos marcados como "obligatorios" son indispensables para continuar con el proceso.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Requisitos Generales */}
      <section style={{padding: '80px 16px', backgroundColor: '#fff'}}>
        <div style={{maxWidth: '56rem', margin: '0 auto'}}>
          <div style={{textAlign: 'center', marginBottom: '64px'}} className="fade-in-up">
            <h2 style={{fontSize: '42px', fontWeight: 'bold', marginBottom: '20px', color: '#111827'}}>
              Requisitos <span style={{background: 'linear-gradient(to right, #eab308, #f59e0b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>Generales</span>
            </h2>
            <p style={{color: '#6b7280', fontSize: '19px'}}>Aplican para todos los tipos de crédito</p>
          </div>

          <div style={{backgroundColor: '#fafafa', borderRadius: '20px', padding: '40px', border: '2px solid #fef3c7', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.06)'}}>
            <div style={{display: 'flex', flexDirection: 'column', gap: '20px'}}>
              {requisitosGenerales.map((req, idx) => (
                <div key={idx} className="slide-in-right" style={{display: 'flex', alignItems: 'center', gap: '16px', padding: '20px', backgroundColor: '#fff', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)', animationDelay: `${idx * 0.1}s`, animationFillMode: 'both'}}>
                  <CheckCircle size={28} style={{color: '#16a34a', flexShrink: 0}} />
                  <span style={{fontSize: '17px', color: '#111827', fontWeight: '500'}}>{req.titulo}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Capacidad de Pago */}
          <div style={{
            marginTop: '48px',
            backgroundColor: '#fef3c7',
            borderRadius: '16px',
            padding: '32px',
            border: '2px solid #eab308',
            boxShadow: '0 4px 20px rgba(234, 179, 8, 0.15)'
          }}>
            <h3 style={{fontSize: '22px', fontWeight: 'bold', marginBottom: '16px', color: '#000', display: 'flex', alignItems: 'center', gap: '12px'}}>
              <Target size={28} style={{color: '#ca8a04'}} />
              Capacidad de Pago
            </h3>
            <p style={{color: '#4b5563', fontSize: '15px', lineHeight: '1.7', marginBottom: '16px'}}>
              Tu pago mensual no debe exceder el <strong>40% de tus ingresos netos mensuales</strong>. 
              Esto asegura que puedas cumplir con tus obligaciones sin comprometer tu estabilidad financiera.
            </p>
            <div style={{backgroundColor: '#fff', padding: '20px', borderRadius: '12px', marginTop: '16px', boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)'}}>
              <p style={{fontSize: '14px', color: '#6b7280', marginBottom: '12px', fontWeight: '600'}}>
                <strong>Ejemplo:</strong> Si tus ingresos mensuales son de $20,000:
              </p>
              <ul style={{fontSize: '14px', color: '#4b5563', paddingLeft: '24px', lineHeight: '2', listStyle: 'disc'}}>
                <li>Pago máximo recomendado: $8,000 mensuales</li>
                <li>Esto te permitiría solicitar aproximadamente: $250,000 a 36 meses</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Proceso Paso a Paso */}
      <section style={{padding: '80px 16px', backgroundColor: '#f9fafb', position: 'relative', overflow: 'hidden'}}>
        <div style={{position: 'absolute', top: 0, right: 0, width: '50%', height: '100%', background: 'radial-gradient(circle at top right, rgba(234, 179, 8, 0.05) 0%, transparent 70%)', pointerEvents: 'none'}} />
        <div style={{maxWidth: '80rem', margin: '0 auto', position: 'relative'}}>
          <div style={{textAlign: 'center', marginBottom: '64px'}} className="fade-in-up">
            <h2 style={{fontSize: '42px', fontWeight: 'bold', marginBottom: '20px', color: '#111827'}}>
              Proceso de <span style={{background: 'linear-gradient(to right, #eab308, #f59e0b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>Solicitud</span>
            </h2>
            <p style={{color: '#6b7280', fontSize: '19px'}}>Obtén tu crédito en 5 simples pasos</p>
          </div>

          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '32px'}}>
            {procesoPaso.map((paso, idx) => (
              <div key={idx} style={{position: 'relative', textAlign: 'center'}} className="scale-in" style={{animationDelay: `${idx * 0.15}s`, animationFillMode: 'both'}}>
                <div className="icon-container" style={{
                  width: '96px',
                  height: '96px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #facc15 0%, #eab308 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 28px',
                  fontSize: '42px',
                  fontWeight: 'bold',
                  color: '#000',
                  boxShadow: '0 12px 35px -5px rgba(234, 179, 8, 0.6)',
                  border: '4px solid #fff'
                }}>
                  {paso.numero}
                </div>
                
                <h3 style={{fontSize: '20px', fontWeight: 'bold', marginBottom: '12px', color: '#111827'}}>
                  {paso.titulo}
                </h3>
                <p style={{fontSize: '14px', color: '#6b7280', marginBottom: '16px', lineHeight: '1.7', padding: '0 12px'}}>
                  {paso.descripcion}
                </p>
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  backgroundColor: '#000',
                  color: '#facc15',
                  fontSize: '13px',
                  fontWeight: 'bold',
                  padding: '10px 20px',
                  borderRadius: '24px',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)'
                }}>
                  <Clock size={16} />
                  {paso.tiempo}
                </div>
              </div>
            ))}
          </div>

          <div style={{textAlign: 'center', marginTop: '64px'}}>
            <button 
              onClick={() => window.location.href = '/solicitar-credito'}
              className="button-hover"
              style={{
                color: '#000',
                padding: '20px 56px',
                borderRadius: '12px',
                fontWeight: 'bold',
                background: 'linear-gradient(135deg, #facc15 0%, #eab308 100%)',
                border: 'none',
                cursor: 'pointer',
                fontSize: '19px',
                boxShadow: '0 8px 20px -4px rgba(234, 179, 8, 0.4)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '12px'
              }}
            >
              Solicitar Mi Crédito
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* Consejos para Mejorar tu Aprobación */}
      <section style={{padding: '80px 16px', backgroundColor: '#fff'}}>
        <div style={{maxWidth: '80rem', margin: '0 auto'}}>
          <div style={{textAlign: 'center', marginBottom: '64px'}} className="fade-in-up">
            <h2 style={{fontSize: '42px', fontWeight: 'bold', marginBottom: '20px', color: '#111827'}}>
              Consejos para <span style={{background: 'linear-gradient(to right, #eab308, #f59e0b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>Mejorar tu Aprobación</span>
            </h2>
          </div>

          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px'}}>
            <div className="card-hover" style={{backgroundColor: '#f0fdf4', borderLeft: '5px solid #16a34a', padding: '32px', borderRadius: '16px', boxShadow: '0 4px 12px rgba(22, 163, 74, 0.1)'}}>
              <div style={{display: 'inline-flex', width: '56px', height: '56px', borderRadius: '12px', background: 'linear-gradient(135deg, #86efac, #4ade80)', alignItems: 'center', justifyContent: 'center', marginBottom: '16px'}}>
                <CheckCircle size={28} style={{color: '#166534'}} />
              </div>
              <h3 style={{fontSize: '20px', fontWeight: 'bold', marginBottom: '12px', color: '#166534'}}>
                Mantén un Buen Historial
              </h3>
              <p style={{fontSize: '15px', color: '#15803d', lineHeight: '1.7'}}>
                Paga tus créditos actuales a tiempo. Un historial crediticio limpio aumenta significativamente tus posibilidades.
              </p>
            </div>

            <div className="card-hover" style={{backgroundColor: '#eff6ff', borderLeft: '5px solid #2563eb', padding: '32px', borderRadius: '16px', boxShadow: '0 4px 12px rgba(37, 99, 235, 0.1)'}}>
              <div style={{display: 'inline-flex', width: '56px', height: '56px', borderRadius: '12px', background: 'linear-gradient(135deg, #93c5fd, #60a5fa)', alignItems: 'center', justifyContent: 'center', marginBottom: '16px'}}>
                <TrendingUp size={28} style={{color: '#1e40af'}} />
              </div>
              <h3 style={{fontSize: '20px', fontWeight: 'bold', marginBottom: '12px', color: '#1e40af'}}>
                Reduce tu Nivel de Deuda
              </h3>
              <p style={{fontSize: '15px', color: '#1e40af', lineHeight: '1.7'}}>
                Intenta que tus deudas totales no excedan el 30% de tus ingresos antes de solicitar un nuevo crédito.
              </p>
            </div>

            <div className="card-hover" style={{backgroundColor: '#fef3c7', borderLeft: '5px solid #eab308', padding: '32px', borderRadius: '16px', boxShadow: '0 4px 12px rgba(234, 179, 8, 0.1)'}}>
              <div style={{display: 'inline-flex', width: '56px', height: '56px', borderRadius: '12px', background: 'linear-gradient(135deg, #fde68a, #fcd34d)', alignItems: 'center', justifyContent: 'center', marginBottom: '16px'}}>
                <Briefcase size={28} style={{color: '#854d0e'}} />
              </div>
              <h3 style={{fontSize: '20px', fontWeight: 'bold', marginBottom: '12px', color: '#854d0e'}}>
                Estabilidad Laboral
              </h3>
              <p style={{fontSize: '15px', color: '#a16207', lineHeight: '1.7'}}>
                Contar con al menos 6 meses de antigüedad en tu empleo actual mejora tu perfil crediticio.
              </p>
            </div>

            <div className="card-hover" style={{backgroundColor: '#fef2f2', borderLeft: '5px solid #dc2626', padding: '32px', borderRadius: '16px', boxShadow: '0 4px 12px rgba(220, 38, 38, 0.1)'}}>
              <div style={{display: 'inline-flex', width: '56px', height: '56px', borderRadius: '12px', background: 'linear-gradient(135deg, #fca5a5, #f87171)', alignItems: 'center', justifyContent: 'center', marginBottom: '16px'}}>
                <FileText size={28} style={{color: '#991b1b'}} />
              </div>
              <h3 style={{fontSize: '20px', fontWeight: 'bold', marginBottom: '12px', color: '#991b1b'}}>
                Documentación Completa
              </h3>
              <p style={{fontSize: '15px', color: '#b91c1c', lineHeight: '1.7'}}>
                Asegúrate de que todos tus documentos estén actualizados, sean legibles y coincidan entre sí.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Preguntas Frecuentes */}
      <section style={{padding: '80px 16px', backgroundColor: '#f9fafb'}}>
        <div style={{maxWidth: '56rem', margin: '0 auto'}}>
          <div style={{textAlign: 'center', marginBottom: '64px'}} className="fade-in-up">
            <h2 style={{fontSize: '42px', fontWeight: 'bold', marginBottom: '20px', color: '#111827'}}>
              Preguntas <span style={{background: 'linear-gradient(to right, #eab308, #f59e0b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>Frecuentes</span>
            </h2>
          </div>

          <div style={{display: 'flex', flexDirection: 'column', gap: '20px'}}>
            {faqs.map((faq, idx) => (
              <div 
                key={idx}
                className="card-hover"
                onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                style={{
                  backgroundColor: expandedFaq === idx ? '#fafafa' : '#fff',
                  borderRadius: '16px',
                  padding: '28px',
                  border: expandedFaq === idx ? '2px solid #eab308' : '1px solid #e5e7eb',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: expandedFaq === idx ? '0 8px 25px rgba(234, 179, 8, 0.15)' : '0 2px 8px rgba(0, 0, 0, 0.04)'
                }}
              >
                <h3 style={{fontSize: '19px', fontWeight: 'bold', marginBottom: expandedFaq === idx ? '16px' : '0', color: '#111827', display: 'flex', alignItems: 'flex-start', gap: '12px', transition: 'margin 0.3s ease'}}>
                  <HelpCircle size={24} style={{color: '#eab308', flexShrink: 0}} />
                  <span style={{flex: 1}}>{faq.pregunta}</span>
                  <ArrowRight 
                    size={20} 
                    style={{
                      color: '#6b7280', 
                      flexShrink: 0, 
                      transform: expandedFaq === idx ? 'rotate(90deg)' : 'rotate(0deg)',
                      transition: 'transform 0.3s ease'
                    }} 
                  />
                </h3>
                {expandedFaq === idx && (
                  <p className="fade-in-up" style={{fontSize: '16px', color: '#4b5563', lineHeight: '1.8', paddingLeft: '36px'}}>
                    {faq.respuesta}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Calculadora Rápida de Capacidad */}
      <section style={{padding: '80px 16px', backgroundColor: '#fff'}}>
        <div style={{maxWidth: '56rem', margin: '0 auto'}}>
          <div style={{textAlign: 'center', marginBottom: '64px'}} className="fade-in-up">
            <h2 style={{fontSize: '42px', fontWeight: 'bold', marginBottom: '20px', color: '#111827'}}>
              Calculadora de <span style={{background: 'linear-gradient(to right, #eab308, #f59e0b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>Capacidad de Pago</span>
            </h2>
            <p style={{color: '#6b7280', fontSize: '19px'}}>Descubre cuánto puedes solicitar</p>
          </div>

          <CalculadoraCapacidad />
        </div>
      </section>

      {/* CTA Final */}
      <section style={{padding: '80px 16px', background: 'linear-gradient(135deg, #000 0%, #1f2937 50%, #000 100%)', position: 'relative', overflow: 'hidden'}}>
        <div style={{position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'radial-gradient(circle at center, rgba(234, 179, 8, 0.1) 0%, transparent 70%)', pointerEvents: 'none'}} />
        <div style={{maxWidth: '56rem', margin: '0 auto', textAlign: 'center', color: '#fff', position: 'relative', zIndex: 1}}>
          <h2 style={{fontSize: '42px', fontWeight: 'bold', marginBottom: '20px'}}>
            ¿Listo para solicitar tu crédito?
          </h2>
          <p style={{fontSize: '20px', color: '#d1d5db', marginBottom: '40px', lineHeight: '1.6'}}>
            Nuestro equipo de asesores está disponible para ayudarte
          </p>
          <div style={{display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap'}}>
            <button 
              onClick={() => window.location.href = '/solicitar-credito'}
              className="button-hover"
              style={{
                backgroundColor: '#facc15',
                color: '#000',
                padding: '18px 40px',
                borderRadius: '12px',
                fontWeight: 'bold',
                border: 'none',
                cursor: 'pointer',
                fontSize: '17px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                boxShadow: '0 8px 20px rgba(250, 204, 21, 0.4)'
              }}
            >
              <ArrowRight size={20} />
              Solicitar Ahora
            </button>
            <button 
              onClick={() => window.location.href = '/contacto'}
              className="button-hover"
              style={{
                backgroundColor: 'transparent',
                color: '#fff',
                padding: '18px 40px',
                borderRadius: '12px',
                fontWeight: 'bold',
                border: '2px solid #fff',
                cursor: 'pointer',
                fontSize: '17px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px'
              }}
            >
              <Phone size={20} />
              Hablar con Asesor
            </button>
          </div>

          <div style={{marginTop: '48px', paddingTop: '32px', borderTop: '1px solid #374151'}}>
            <p style={{fontSize: '15px', color: '#9ca3af', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', flexWrap: 'wrap'}}>
              <Phone size={18} style={{color: '#facc15'}} />
              <span>Línea de atención: <span style={{color: '#facc15', fontWeight: 'bold'}}>800-123-4567</span></span>
              <span style={{color: '#4b5563'}}>|</span>
              <span>Lunes a Viernes 9:00 AM - 6:00 PM</span>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

// Componente de Calculadora de Capacidad
const CalculadoraCapacidad = () => {
  const [ingresosMonthly, setIngresosMonthly] = useState(20000);
  const [gastosMonthly, setGastosMonthly] = useState(8000);
  const [tasaInteres, setTasaInteres] = useState(18);
  const [plazoMeses, setPlazoMeses] = useState(36);

  const calcularCapacidad = () => {
    const ingresosNetos = ingresosMonthly - gastosMonthly;
    const capacidadPago = ingresosNetos * 0.4;
    
    const tasaMensual = tasaInteres / 100 / 12;
    const montoMaximo = capacidadPago * ((1 - Math.pow(1 + tasaMensual, -plazoMeses)) / tasaMensual);
    
    return {
      ingresosNetos,
      capacidadPago,
      montoMaximo: Math.floor(montoMaximo)
    };
  };

  const { ingresosNetos, capacidadPago, montoMaximo } = calcularCapacidad();
  const porcentajeCompromiso = ((capacidadPago / ingresosMonthly) * 100).toFixed(1);

  return (
    <div style={{backgroundColor: '#fff', borderRadius: '20px', boxShadow: '0 10px 40px -10px rgba(0, 0, 0, 0.1)', padding: '40px', border: '2px solid #fef3c7'}}>
      <div style={{display: 'flex', flexDirection: 'column', gap: '32px'}}>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '32px'}}>
          <div>
            <label style={{display: 'flex', alignItems: 'center', gap: '8px', color: '#111827', fontWeight: '600', marginBottom: '12px', fontSize: '15px'}}>
              <DollarSign size={18} style={{color: '#16a34a'}} />
              Ingresos Mensuales
            </label>
            <div style={{position: 'relative'}}>
              <span style={{position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#6b7280', fontWeight: '600'}}>$</span>
              <input
                type="number"
                value={ingresosMonthly}
                onChange={(e) => setIngresosMonthly(Number(e.target.value))}
                min="5000"
                step="1000"
                style={{
                  width: '100%',
                  paddingLeft: '36px',
                  paddingRight: '16px',
                  padding: '14px 16px',
                  paddingLeft: '36px',
                  border: '2px solid #e5e7eb',
                  borderRadius: '12px',
                  fontSize: '16px',
                  boxSizing: 'border-box',
                  fontFamily: 'inherit',
                  fontWeight: '600'
                }}
              />
            </div>
          </div>

          <div>
            <label style={{display: 'flex', alignItems: 'center', gap: '8px', color: '#111827', fontWeight: '600', marginBottom: '12px', fontSize: '15px'}}>
              <CreditCard size={18} style={{color: '#dc2626'}} />
              Gastos Fijos Mensuales
            </label>
            <div style={{position: 'relative'}}>
              <span style={{position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#6b7280', fontWeight: '600'}}>$</span>
              <input
                type="number"
                value={gastosMonthly}
                onChange={(e) => setGastosMonthly(Number(e.target.value))}
                min="0"
                step="500"
                style={{
                  width: '100%',
                  paddingLeft: '36px',
                  paddingRight: '16px',
                  padding: '14px 16px',
                  paddingLeft: '36px',
                  border: '2px solid #e5e7eb',
                  borderRadius: '12px',
                  fontSize: '16px',
                  boxSizing: 'border-box',
                  fontFamily: 'inherit',
                  fontWeight: '600'
                }}
              />
            </div>
          </div>
        </div>

        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '32px'}}>
          <div>
            <label style={{display: 'flex', alignItems: 'center', gap: '8px', color: '#111827', fontWeight: '600', marginBottom: '12px', fontSize: '15px'}}>
              <TrendingUp size={18} style={{color: '#2563eb'}} />
              Tasa de Interés Anual
            </label>
            <input
              type="range"
              min="10"
              max="40"
              value={tasaInteres}
              onChange={(e) => setTasaInteres(Number(e.target.value))}
              step="0.5"
              style={{width: '100%', cursor: 'pointer'}}
            />
            <div style={{fontSize: '24px', fontWeight: 'bold', color: '#ca8a04', marginTop: '12px', textAlign: 'center'}}>
              {tasaInteres.toFixed(1)}%
            </div>
          </div>

          <div>
            <label style={{display: 'flex', alignItems: 'center', gap: '8px', color: '#111827', fontWeight: '600', marginBottom: '12px', fontSize: '15px'}}>
              <Clock size={18} style={{color: '#7c3aed'}} />
              Plazo (meses)
            </label>
            <input
              type="range"
              min="12"
              max="84"
              value={plazoMeses}
              onChange={(e) => setPlazoMeses(Number(e.target.value))}
              step="6"
              style={{width: '100%', cursor: 'pointer'}}
            />
            <div style={{fontSize: '24px', fontWeight: 'bold', color: '#ca8a04', marginTop: '12px', textAlign: 'center'}}>
              {plazoMeses} meses
            </div>
          </div>
        </div>

        <div style={{
          backgroundColor: '#000',
          color: '#fff',
          padding: '40px',
          borderRadius: '16px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '32px',
          boxShadow: '0 8px 25px rgba(0, 0, 0, 0.3)'
        }}>
          <div>
            <p style={{fontSize: '13px', color: '#9ca3af', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.5px'}}>Ingresos Disponibles</p>
            <p style={{fontSize: '32px', fontWeight: 'bold', color: '#fff'}}>
              ${ingresosNetos.toLocaleString()}
            </p>
          </div>
          <div>
            <p style={{fontSize: '13px', color: '#4ade80', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.5px'}}>Pago Mensual Sugerido</p>
            <p style={{fontSize: '32px', fontWeight: 'bold', color: '#4ade80'}}>
              ${Math.round(capacidadPago).toLocaleString()}
            </p>
            <p style={{fontSize: '12px', color: '#9ca3af', marginTop: '6px'}}>
              ({porcentajeCompromiso}% de tus ingresos)
            </p>
          </div>
          <div>
            <p style={{fontSize: '13px', color: '#facc15', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.5px'}}>Monto Máximo Sugerido</p>
            <p style={{fontSize: '32px', fontWeight: 'bold', color: '#facc15'}}>
              ${montoMaximo.toLocaleString()}
            </p>
          </div>
        </div>

        <div style={{
          backgroundColor: '#fef3c7',
          padding: '20px',
          borderRadius: '12px',
          border: '2px solid #eab308',
          display: 'flex',
          gap: '12px',
          alignItems: 'flex-start'
        }}>
          <AlertCircle size={20} style={{color: '#854d0e', flexShrink: 0, marginTop: '2px'}} />
          <p style={{fontSize: '14px', color: '#854d0e', lineHeight: '1.7'}}>
            <strong>Nota:</strong> Este cálculo es una estimación basada en el 40% de tus ingresos disponibles. 
            El monto final aprobado dependerá de tu historial crediticio, capacidad de pago y análisis de riesgo.
          </p>
        </div>
      </div>
    </div>
  );
};

export default RequisitosCreditoPage;