import React, { useState } from 'react';
import { CheckCircle, XCircle, AlertCircle, FileText, User, CreditCard, Home, Briefcase, Clock, Phone, MessageCircle, ArrowRight, HelpCircle } from 'lucide-react';

const RequisitosPage = () => {
  const [tipoCliente, setTipoCliente] = useState('persona');
  const [expandedFaq, setExpandedFaq] = useState(null);

  const requisitosPersona = [
    {
      icono: <User size={24} />,
      titulo: 'Identificación Oficial',
      descripcion: 'INE, Pasaporte vigente o Cédula Profesional',
      obligatorio: true
    },
    {
      icono: <FileText size={24} />,
      titulo: 'Comprobante de Domicilio',
      descripcion: 'No mayor a 3 meses (luz, agua, teléfono o estado de cuenta)',
      obligatorio: true
    },
    {
      icono: <FileText size={24} />,
      titulo: 'RFC',
      descripcion: 'Registro Federal de Contribuyentes actualizado',
      obligatorio: true
    },
    {
      icono: <CreditCard size={24} />,
      titulo: 'Cuenta Bancaria',
      descripcion: 'Estado de cuenta o carátula con CLABE interbancaria',
      obligatorio: true
    },
    {
      icono: <Briefcase size={24} />,
      titulo: 'Comprobante de Ingresos',
      descripcion: 'Últimos 3 recibos de nómina o declaración anual (recomendado)',
      obligatorio: false
    }
  ];

  const requisitosEmpresa = [
    {
      icono: <Briefcase size={24} />,
      titulo: 'Acta Constitutiva',
      descripcion: 'Documento que acredita la constitución legal de la empresa',
      obligatorio: true
    },
    {
      icono: <FileText size={24} />,
      titulo: 'RFC de la Empresa',
      descripcion: 'Registro Federal de Contribuyentes vigente',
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
      descripcion: 'Documento que acredita facultades del representante',
      obligatorio: true
    },
    {
      icono: <Home size={24} />,
      titulo: 'Comprobante de Domicilio Fiscal',
      descripcion: 'No mayor a 3 meses',
      obligatorio: true
    },
    {
      icono: <CreditCard size={24} />,
      titulo: 'Cuenta Bancaria Empresarial',
      descripcion: 'Estado de cuenta con CLABE de la empresa',
      obligatorio: true
    },
    {
      icono: <FileText size={24} />,
      titulo: 'Estados Financieros',
      descripcion: 'Últimos 2 ejercicios fiscales (recomendado)',
      obligatorio: false
    }
  ];

  const requisitosGenerales = [
    {
      titulo: 'Ser mayor de 18 años',
      cumple: true
    },
    {
      titulo: 'Residir en territorio mexicano',
      cumple: true
    },
    {
      titulo: 'No estar en el Buró de Crédito con calificación negativa',
      cumple: true
    },
    {
      titulo: 'Contar con monto mínimo según el producto seleccionado',
      cumple: true
    }
  ];

  const procesoPaso = [
    {
      numero: '1',
      titulo: 'Registro',
      descripcion: 'Crea tu cuenta y completa tu perfil de inversor',
      tiempo: '5 min'
    },
    {
      numero: '2',
      titulo: 'Documentación',
      descripcion: 'Sube los documentos requeridos de forma digital',
      tiempo: '10 min'
    },
    {
      numero: '3',
      titulo: 'Verificación',
      descripcion: 'Nuestro equipo valida tu información',
      tiempo: '24-48 hrs'
    },
    {
      numero: '4',
      titulo: 'Inversión',
      descripcion: '¡Listo! Ya puedes comenzar a invertir',
      tiempo: 'Inmediato'
    }
  ];

  const faqs = [
    {
      pregunta: '¿Cuánto tiempo tarda el proceso de verificación?',
      respuesta: 'El proceso de verificación suele tardar entre 24 y 48 horas hábiles una vez que hayas enviado toda la documentación completa.'
    },
    {
      pregunta: '¿Puedo invertir si vivo en el extranjero?',
      respuesta: 'Por el momento, solo aceptamos inversores que residan en México y cuenten con documentación mexicana vigente.'
    },
    {
      pregunta: '¿Qué formato deben tener los documentos?',
      respuesta: 'Aceptamos documentos en formato PDF, JPG o PNG. Asegúrate de que sean legibles y la información esté completa.'
    },
    {
      pregunta: '¿Necesito una cuenta bancaria específica?',
      respuesta: 'Puedes usar cualquier cuenta bancaria mexicana a tu nombre (o de la empresa). Solo necesitamos la CLABE interbancaria para realizar las transferencias.'
    }
  ];

  const requisitosActuales = tipoCliente === 'persona' ? requisitosPersona : requisitosEmpresa;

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
        
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.8;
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
        
        .step-connector {
          transition: all 0.5s ease;
        }
      `}</style>

      {/* Hero Section */}
      <section style={{background: 'linear-gradient(135deg, #000 0%, #1f2937 50%, #000 100%)', color: '#fff', padding: '80px 16px', textAlign: 'center', position: 'relative', overflow: 'hidden'}}>
        <div style={{position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'radial-gradient(circle at 30% 50%, rgba(234, 179, 8, 0.1) 0%, transparent 50%)', pointerEvents: 'none'}} />
        <div style={{maxWidth: '80rem', margin: '0 auto', position: 'relative', zIndex: 1}} className="fade-in-up">
          <h1 style={{fontSize: '56px', fontWeight: '800', marginBottom: '24px', letterSpacing: '-1px'}}>
            Requisitos para <span style={{color: '#facc15', textShadow: '0 0 30px rgba(250, 204, 21, 0.3)'}}>Invertir</span>
          </h1>
          <p style={{fontSize: '22px', color: '#d1d5db', maxWidth: '48rem', margin: '0 auto', lineHeight: '1.6', fontWeight: '300'}}>
            Todo lo que necesitas saber para comenzar tu viaje de inversión
          </p>
        </div>
      </section>

      {/* Selector de Tipo de Cliente */}
      <section style={{padding: '64px 16px', backgroundColor: '#fff'}}>
        <div style={{maxWidth: '56rem', margin: '0 auto'}}>
          <div style={{textAlign: 'center', marginBottom: '48px'}} className="fade-in-up">
            <h2 style={{fontSize: '36px', fontWeight: 'bold', marginBottom: '16px', color: '#111827'}}>
              ¿Cómo deseas invertir?
            </h2>
            <p style={{color: '#6b7280', fontSize: '18px'}}>Selecciona el tipo de cuenta que se ajuste a ti</p>
          </div>

          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '32px', maxWidth: '700px', margin: '0 auto'}}>
            <button
              onClick={() => setTipoCliente('persona')}
              className="card-hover scale-in"
              style={{
                padding: '40px 32px',
                borderRadius: '16px',
                border: tipoCliente === 'persona' ? '3px solid #eab308' : '2px solid #e5e7eb',
                backgroundColor: tipoCliente === 'persona' ? '#fffbeb' : '#fff',
                cursor: 'pointer',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                textAlign: 'center',
                boxShadow: tipoCliente === 'persona' ? '0 10px 40px -10px rgba(234, 179, 8, 0.4)' : '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
              }}
            >
              <div className="icon-container" style={{display: 'inline-block'}}>
                <User size={56} style={{margin: '0 auto 20px', color: tipoCliente === 'persona' ? '#ca8a04' : '#6b7280'}} />
              </div>
              <h3 style={{fontSize: '22px', fontWeight: 'bold', marginBottom: '12px', color: '#111827'}}>Persona Física</h3>
              <p style={{fontSize: '15px', color: '#6b7280', lineHeight: '1.6'}}>Inversión individual</p>
            </button>

            <button
              onClick={() => setTipoCliente('empresa')}
              className="card-hover scale-in"
              style={{
                padding: '40px 32px',
                borderRadius: '16px',
                border: tipoCliente === 'empresa' ? '3px solid #eab308' : '2px solid #e5e7eb',
                backgroundColor: tipoCliente === 'empresa' ? '#fffbeb' : '#fff',
                cursor: 'pointer',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                textAlign: 'center',
                boxShadow: tipoCliente === 'empresa' ? '0 10px 40px -10px rgba(234, 179, 8, 0.4)' : '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
              }}
            >
              <div className="icon-container" style={{display: 'inline-block'}}>
                <Briefcase size={56} style={{margin: '0 auto 20px', color: tipoCliente === 'empresa' ? '#ca8a04' : '#6b7280'}} />
              </div>
              <h3 style={{fontSize: '22px', fontWeight: 'bold', marginBottom: '12px', color: '#111827'}}>Persona Moral</h3>
              <p style={{fontSize: '15px', color: '#6b7280', lineHeight: '1.6'}}>Inversión empresarial</p>
            </button>
          </div>
        </div>
      </section>

      {/* Documentos Requeridos */}
      <section style={{padding: '80px 16px', backgroundColor: '#f9fafb'}}>
        <div style={{maxWidth: '80rem', margin: '0 auto'}}>
          <div style={{textAlign: 'center', marginBottom: '64px'}} className="fade-in-up">
            <h2 style={{fontSize: '42px', fontWeight: 'bold', marginBottom: '20px', color: '#111827'}}>
              Documentos <span style={{background: 'linear-gradient(to right, #eab308, #f59e0b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>Requeridos</span>
            </h2>
            <p style={{color: '#6b7280', fontSize: '19px'}}>
              Para {tipoCliente === 'persona' ? 'personas físicas' : 'personas morales'}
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
              <h4 style={{fontWeight: 'bold', marginBottom: '12px', color: '#1e40af', fontSize: '18px'}}>Nota Importante</h4>
              <p style={{fontSize: '15px', color: '#1e40af', lineHeight: '1.7'}}>
                Todos los documentos deben estar vigentes y ser legibles. Los documentos marcados como "recomendado" 
                no son obligatorios pero pueden acelerar tu proceso de aprobación y aumentar tus límites de inversión.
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
        </div>
      </section>

      {/* Proceso Paso a Paso */}
      <section style={{padding: '80px 16px', backgroundColor: '#f9fafb', position: 'relative', overflow: 'hidden'}}>
        <div style={{position: 'absolute', top: 0, right: 0, width: '50%', height: '100%', background: 'radial-gradient(circle at top right, rgba(234, 179, 8, 0.05) 0%, transparent 70%)', pointerEvents: 'none'}} />
        <div style={{maxWidth: '80rem', margin: '0 auto', position: 'relative'}}>
          <div style={{textAlign: 'center', marginBottom: '64px'}} className="fade-in-up">
            <h2 style={{fontSize: '42px', fontWeight: 'bold', marginBottom: '20px', color: '#111827'}}>
              Proceso de <span style={{background: 'linear-gradient(to right, #eab308, #f59e0b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>Registro</span>
            </h2>
            <p style={{color: '#6b7280', fontSize: '19px'}}>Comienza a invertir en solo 4 pasos</p>
          </div>

          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '48px'}}>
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
                
                <h3 style={{fontSize: '22px', fontWeight: 'bold', marginBottom: '12px', color: '#111827'}}>
                  {paso.titulo}
                </h3>
                <p style={{fontSize: '15px', color: '#6b7280', marginBottom: '16px', lineHeight: '1.7', padding: '0 12px'}}>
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

                {idx < procesoPaso.length - 1 && (
                  <div className="step-connector" style={{
                    position: 'absolute',
                    top: '48px',
                    right: '-24px',
                    width: '48px',
                    height: '4px',
                    background: 'linear-gradient(to right, #facc15, #eab308)',
                    borderRadius: '2px',
                    display: window.innerWidth < 768 ? 'none' : 'block',
                    opacity: 0.6
                  }} />
                )}
              </div>
            ))}
          </div>

          <div style={{textAlign: 'center', marginTop: '64px'}}>
            <button 
              onClick={() => window.location.href = '/registro'}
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
              Comenzar Registro
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* Preguntas Frecuentes */}
      <section style={{padding: '80px 16px', backgroundColor: '#fff'}}>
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

      {/* CTA Final */}
      <section style={{padding: '80px 16px', background: 'linear-gradient(135deg, #000 0%, #1f2937 50%, #000 100%)', position: 'relative', overflow: 'hidden'}}>
        <div style={{position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'radial-gradient(circle at center, rgba(234, 179, 8, 0.1) 0%, transparent 70%)', pointerEvents: 'none'}} />
        <div style={{maxWidth: '56rem', margin: '0 auto', textAlign: 'center', color: '#fff', position: 'relative', zIndex: 1}}>
          <h2 style={{fontSize: '42px', fontWeight: 'bold', marginBottom: '20px'}}>
            ¿Tienes más preguntas?
          </h2>
          <p style={{fontSize: '20px', color: '#d1d5db', marginBottom: '40px', lineHeight: '1.6'}}>
            Nuestro equipo está listo para ayudarte
          </p>
          <div style={{display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap'}}>
            <button className="button-hover" style={{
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
            }}>
              <Phone size={20} />
              Contactar Asesor
            </button>
            <button className="button-hover" style={{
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
            }}>
              <MessageCircle size={20} />
              Chat en Vivo
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default RequisitosPage;