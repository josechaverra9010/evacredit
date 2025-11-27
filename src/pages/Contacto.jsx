import React, { useState } from 'react';
import { Send, CheckCircle, AlertTriangle, User, Phone, Mail, MessageSquare, MapPin, Clock, Building2, MessageCircle, Facebook } from 'lucide-react';

const ContactoPage = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    asunto: '',
    mensaje: ''
  });
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!formData.nombre || !formData.email || !formData.asunto || !formData.mensaje) {
      setError('Por favor completa todos los campos obligatorios');
      return;
    }

    setLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setSuccess('¡Mensaje enviado! Te contactaremos pronto.');
      setFormData({
        nombre: '',
        email: '',
        telefono: '',
        asunto: '',
        mensaje: ''
      });
    } catch (err) {
      setError('Error al enviar. Intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  const sucursales = [
    {
      ciudad: 'Bogotá',
      direccion: 'Cra 7 #123',
      telefono: '(601) 234-5678',
      horario: 'Lun-Vie: 9:00-18:00'
    },
    {
      ciudad: 'Medellín',
      direccion: 'Calle 10 #456',
      telefono: '(604) 345-6789',
      horario: 'Lun-Vie: 9:00-18:00'
    },
    {
      ciudad: 'Cali',
      direccion: 'Av. 5 #789',
      telefono: '(602) 456-7890',
      horario: 'Lun-Vie: 9:00-18:00'
    }
  ];

  const canales = [
    { icon: <MessageCircle size={24} />, name: 'WhatsApp', desc: 'Chatea con nosotros', color: '#22c55e' },
    { icon: <Facebook size={24} />, name: 'Messenger', desc: 'Respuesta instantánea', color: '#2563eb' },
    { icon: <MessageSquare size={24} />, name: 'Chat en Vivo', desc: 'Atención inmediata', color: '#eab308' }
  ];

  return (
    <div style={{minHeight: '100vh', backgroundColor: '#f9fafb', fontFamily: 'system-ui, -apple-system, sans-serif'}}>
      <style>{`
        input:focus, select:focus, textarea:focus {
          outline: none;
          border-color: #eab308 !important;
          box-shadow: 0 0 0 3px rgba(234, 179, 8, 0.1);
        }
        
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
        
        .fade-in-up {
          animation: fadeInUp 0.6s ease-out forwards;
        }
        
        .slide-in-left {
          animation: slideInLeft 0.5s ease-out forwards;
        }
        
        .scale-in {
          animation: scaleIn 0.4s ease-out forwards;
        }
        
        .card-hover {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .card-hover:hover {
          transform: translateY(-4px);
          box-shadow: 0 15px 35px -5px rgba(0, 0, 0, 0.15);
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
        
        .input-field {
          transition: all 0.3s ease;
        }
        
        .input-field:hover {
          border-color: #d1d5db;
        }
        
        .channel-card {
          transition: all 0.3s ease;
        }
        
        .channel-card:hover {
          transform: translateX(8px);
        }
      `}</style>

      {/* Hero */}
      <section style={{background: 'linear-gradient(135deg, #000 0%, #1f2937 50%, #000 100%)', color: '#fff', padding: '80px 16px', textAlign: 'center', position: 'relative', overflow: 'hidden'}}>
        <div style={{position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'radial-gradient(circle at 30% 50%, rgba(234, 179, 8, 0.1) 0%, transparent 50%)', pointerEvents: 'none'}} />
        <div style={{maxWidth: '80rem', margin: '0 auto', position: 'relative', zIndex: 1}} className="fade-in-up">
          <h1 style={{fontSize: '56px', fontWeight: '800', marginBottom: '24px', letterSpacing: '-1px'}}>
            Estamos Aquí para <span style={{color: '#facc15', textShadow: '0 0 30px rgba(250, 204, 21, 0.3)'}}>Ayudarte</span>
          </h1>
          <p style={{fontSize: '22px', color: '#d1d5db', lineHeight: '1.6', fontWeight: '300'}}>Contáctanos y resolveremos todas tus dudas</p>
        </div>
      </section>

      {/* Contenido */}
      <section style={{padding: '80px 16px', backgroundColor: '#f9fafb'}}>
        <div style={{maxWidth: '80rem', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '56px'}}>
          {/* Formulario */}
          <div className="scale-in">
            <div style={{backgroundColor: '#fff', borderRadius: '20px', boxShadow: '0 10px 40px -10px rgba(0, 0, 0, 0.1)', padding: '40px'}}>
              <h2 style={{fontSize: '32px', fontWeight: 'bold', marginBottom: '28px', color: '#111827'}}>Envíanos un Mensaje</h2>
              
              {success && (
                <div className="fade-in-up" style={{backgroundColor: '#dcfce7', border: '2px solid #86efac', color: '#166534', padding: '16px 20px', borderRadius: '12px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '12px'}}>
                  <CheckCircle size={20} />
                  <span>{success}</span>
                </div>
              )}

              {error && (
                <div className="fade-in-up" style={{backgroundColor: '#fee2e2', border: '2px solid #fca5a5', color: '#b91c1c', padding: '16px 20px', borderRadius: '12px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '12px'}}>
                  <AlertTriangle size={20} />
                  <span>{error}</span>
                </div>
              )}

              <div style={{display: 'flex', flexDirection: 'column', gap: '20px'}}>
                <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '20px'}}>
                  <div>
                    <label style={{display: 'flex', alignItems: 'center', gap: '8px', color: '#111827', fontWeight: '600', marginBottom: '10px', fontSize: '15px'}}>
                      <User size={18} />
                      Nombre *
                    </label>
                    <input
                      type="text"
                      name="nombre"
                      value={formData.nombre}
                      onChange={handleChange}
                      className="input-field"
                      style={{width: '100%', padding: '14px 18px', border: '2px solid #e5e7eb', borderRadius: '12px', fontSize: '15px', boxSizing: 'border-box', fontFamily: 'inherit'}}
                      placeholder="Tu nombre"
                    />
                  </div>
                  <div>
                    <label style={{display: 'flex', alignItems: 'center', gap: '8px', color: '#111827', fontWeight: '600', marginBottom: '10px', fontSize: '15px'}}>
                      <Phone size={18} />
                      Teléfono
                    </label>
                    <input
                      type="tel"
                      name="telefono"
                      value={formData.telefono}
                      onChange={handleChange}
                      className="input-field"
                      style={{width: '100%', padding: '14px 18px', border: '2px solid #e5e7eb', borderRadius: '12px', fontSize: '15px', boxSizing: 'border-box', fontFamily: 'inherit'}}
                      placeholder="+57 300 123 4567"
                    />
                  </div>
                </div>

                <div>
                  <label style={{display: 'flex', alignItems: 'center', gap: '8px', color: '#111827', fontWeight: '600', marginBottom: '10px', fontSize: '15px'}}>
                    <Mail size={18} />
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="input-field"
                    style={{width: '100%', padding: '14px 18px', border: '2px solid #e5e7eb', borderRadius: '12px', fontSize: '15px', boxSizing: 'border-box', fontFamily: 'inherit'}}
                    placeholder="tu@email.com"
                  />
                </div>

                <div>
                  <label style={{display: 'flex', alignItems: 'center', gap: '8px', color: '#111827', fontWeight: '600', marginBottom: '10px', fontSize: '15px'}}>
                    <MessageSquare size={18} />
                    Asunto *
                  </label>
                  <select
                    name="asunto"
                    value={formData.asunto}
                    onChange={handleChange}
                    className="input-field"
                    style={{width: '100%', padding: '14px 18px', border: '2px solid #e5e7eb', borderRadius: '12px', fontSize: '15px', boxSizing: 'border-box', fontFamily: 'inherit', cursor: 'pointer'}}
                  >
                    <option value="">Selecciona un asunto</option>
                    <option value="Información sobre Créditos">Información sobre Créditos</option>
                    <option value="Información sobre Inversiones">Información sobre Inversiones</option>
                    <option value="Soporte Técnico">Soporte Técnico</option>
                    <option value="Quejas y Sugerencias">Quejas y Sugerencias</option>
                    <option value="Otro">Otro</option>
                  </select>
                </div>

                <div>
                  <label style={{display: 'flex', alignItems: 'center', gap: '8px', color: '#111827', fontWeight: '600', marginBottom: '10px', fontSize: '15px'}}>
                    <MessageSquare size={18} />
                    Mensaje *
                  </label>
                  <textarea
                    name="mensaje"
                    value={formData.mensaje}
                    onChange={handleChange}
                    rows="5"
                    className="input-field"
                    style={{width: '100%', padding: '14px 18px', border: '2px solid #e5e7eb', borderRadius: '12px', fontSize: '15px', boxSizing: 'border-box', fontFamily: 'inherit', resize: 'vertical'}}
                    placeholder="Escribe tu mensaje aquí..."
                  />
                </div>

                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="button-hover"
                  style={{width: '100%', color: '#000', fontWeight: 'bold', padding: '16px 28px', borderRadius: '12px', background: 'linear-gradient(135deg, #facc15 0%, #eab308 100%)', border: 'none', cursor: loading ? 'not-allowed' : 'pointer', fontSize: '17px', opacity: loading ? 0.6 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', boxShadow: '0 8px 20px rgba(234, 179, 8, 0.3)'}}
                >
                  {loading ? (
                    <>
                      <Clock size={20} style={{animation: 'pulse 1.5s infinite'}} />
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      Enviar Mensaje
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Información de Contacto */}
          <div style={{display: 'flex', flexDirection: 'column', gap: '28px'}}>
            {/* Oficina Principal */}
            <div className="card-hover" style={{backgroundColor: '#fff', borderRadius: '20px', boxShadow: '0 10px 40px -10px rgba(0, 0, 0, 0.1)', padding: '40px'}}>
              <h3 style={{fontSize: '26px', fontWeight: 'bold', marginBottom: '28px', display: 'flex', alignItems: 'center', gap: '12px', color: '#111827'}}>
                <Building2 size={32} style={{color: '#eab308'}} />
                Oficina Principal
              </h3>
              <div style={{display: 'flex', flexDirection: 'column', gap: '20px'}}>
                <div style={{display: 'flex', alignItems: 'flex-start', gap: '16px'}}>
                  <div style={{width: '44px', height: '44px', borderRadius: '12px', background: 'linear-gradient(135deg, #fef3c7, #fde68a)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
                    <MapPin size={22} style={{color: '#ca8a04'}} />
                  </div>
                  <div>
                    <p style={{fontWeight: '600', marginBottom: '6px', color: '#111827', fontSize: '16px'}}>Dirección</p>
                    <p style={{color: '#6b7280', lineHeight: '1.6', fontSize: '15px'}}>Cra 7 #123, Chapinero<br />Bogotá, Colombia</p>
                  </div>
                </div>
                <div style={{display: 'flex', alignItems: 'center', gap: '16px'}}>
                  <div style={{width: '44px', height: '44px', borderRadius: '12px', background: 'linear-gradient(135deg, #fef3c7, #fde68a)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
                    <Phone size={22} style={{color: '#ca8a04'}} />
                  </div>
                  <div>
                    <p style={{fontWeight: '600', marginBottom: '6px', color: '#111827', fontSize: '16px'}}>Teléfono</p>
                    <p style={{color: '#6b7280', fontSize: '15px'}}>+57 (601) 234-5678</p>
                  </div>
                </div>
                <div style={{display: 'flex', alignItems: 'center', gap: '16px'}}>
                  <div style={{width: '44px', height: '44px', borderRadius: '12px', background: 'linear-gradient(135deg, #fef3c7, #fde68a)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
                    <Mail size={22} style={{color: '#ca8a04'}} />
                  </div>
                  <div>
                    <p style={{fontWeight: '600', marginBottom: '6px', color: '#111827', fontSize: '16px'}}>Email</p>
                    <p style={{color: '#6b7280', fontSize: '15px'}}>info@ebacredits.com</p>
                  </div>
                </div>
                <div style={{display: 'flex', alignItems: 'flex-start', gap: '16px'}}>
                  <div style={{width: '44px', height: '44px', borderRadius: '12px', background: 'linear-gradient(135deg, #fef3c7, #fde68a)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
                    <Clock size={22} style={{color: '#ca8a04'}} />
                  </div>
                  <div>
                    <p style={{fontWeight: '600', marginBottom: '6px', color: '#111827', fontSize: '16px'}}>Horario</p>
                    <p style={{color: '#6b7280', lineHeight: '1.6', fontSize: '15px'}}>Lunes a Viernes: 9:00 - 18:00<br />Sábados: 9:00 - 14:00</p>
                  </div>
                </div>
              </div>

              {/* Mapa */}
              <div style={{marginTop: '28px', height: '280px', backgroundColor: '#e5e7eb', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)'}}>
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3976.714285714286!2d-74.064!3d4.659!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNMKwMzknMzIuNCJOIDc0wrAwMzczOC40Ilc!5e0!3m2!1ses!2sco!4v1234567890"
                  width="100%" 
                  height="100%" 
                  style={{border: 0}} 
                  allowFullScreen={true}
                  loading="lazy"
                  title="Mapa de ubicación"
                />
              </div>
            </div>

            {/* Canales de Atención */}
            <div className="card-hover" style={{borderRadius: '20px', boxShadow: '0 10px 40px -10px rgba(0, 0, 0, 0.1)', padding: '40px', border: '2px solid #fef3c7', background: 'linear-gradient(135deg, #fef3c7 0%, #fff 100%)'}}>
              <h3 style={{fontSize: '26px', fontWeight: 'bold', marginBottom: '28px', color: '#111827'}}>Otros Canales</h3>
              <div style={{display: 'flex', flexDirection: 'column', gap: '16px'}}>
                {canales.map((canal, idx) => (
                  <a 
                    key={idx}
                    href={canal.name === 'WhatsApp' ? 'https://wa.me/573001234567' : '#'}
                    target={canal.name === 'WhatsApp' ? '_blank' : undefined}
                    rel={canal.name === 'WhatsApp' ? 'noopener noreferrer' : undefined}
                    className="channel-card"
                    style={{display: 'flex', alignItems: 'center', padding: '20px', backgroundColor: '#fff', borderRadius: '14px', cursor: 'pointer', textDecoration: 'none', color: 'inherit', border: '2px solid transparent', boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)'}}
                  >
                    <div style={{width: '52px', height: '52px', backgroundColor: canal.color, borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: '18px', color: '#fff', boxShadow: `0 4px 12px ${canal.color}40`}}>
                      {canal.icon}
                    </div>
                    <div>
                      <p style={{fontWeight: '600', color: '#111827', fontSize: '17px', marginBottom: '4px'}}>{canal.name}</p>
                      <p style={{fontSize: '14px', color: '#6b7280'}}>{canal.desc}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Preguntas Frecuentes */}
            <div className="card-hover" style={{backgroundColor: '#000', color: '#fff', borderRadius: '20px', boxShadow: '0 10px 40px -10px rgba(0, 0, 0, 0.3)', padding: '40px'}}>
              <h3 style={{fontSize: '26px', fontWeight: 'bold', marginBottom: '18px'}}>¿Tienes Dudas?</h3>
              <p style={{color: '#d1d5db', marginBottom: '28px', lineHeight: '1.6', fontSize: '15px'}}>Consulta nuestras preguntas frecuentes, quizá encuentres la respuesta que buscas.</p>
              <button 
                onClick={() => window.location.href = '/faq'}
                className="button-hover"
                style={{color: '#000', padding: '14px 28px', borderRadius: '12px', fontWeight: 'bold', background: 'linear-gradient(135deg, #facc15 0%, #eab308 100%)', border: 'none', width: '100%', textAlign: 'center', cursor: 'pointer', fontSize: '16px', boxShadow: '0 8px 20px rgba(250, 204, 21, 0.3)'}}
              >
                Ver FAQ
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Sucursales */}
      <section style={{padding: '80px 16px', backgroundColor: '#fff'}}>
        <div style={{maxWidth: '80rem', margin: '0 auto'}}>
          <div style={{textAlign: 'center', marginBottom: '64px'}} className="fade-in-up">
            <h2 style={{fontSize: '42px', fontWeight: 'bold', marginBottom: '20px', color: '#111827'}}>
              Nuestras <span style={{background: 'linear-gradient(to right, #eab308, #f59e0b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>Sucursales</span>
            </h2>
            <p style={{color: '#6b7280', fontSize: '19px'}}>Encuéntranos en las principales ciudades</p>
          </div>

          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px'}}>
            {sucursales.map((sucursal, idx) => (
              <div key={idx} className="card-hover" style={{backgroundColor: '#fafafa', borderRadius: '16px', padding: '32px', cursor: 'pointer', border: '2px solid #f3f4f6'}}>
                <h3 style={{fontWeight: 'bold', fontSize: '22px', marginBottom: '20px', color: '#111827', display: 'flex', alignItems: 'center', gap: '10px'}}>
                  <Building2 size={24} style={{color: '#eab308'}} />
                  {sucursal.ciudad}
                </h3>
                <div style={{display: 'flex', flexDirection: 'column', gap: '12px'}}>
                  <p style={{color: '#4b5563', fontSize: '15px', display: 'flex', alignItems: 'flex-start', gap: '10px'}}>
                    <MapPin size={18} style={{color: '#6b7280', flexShrink: 0, marginTop: '2px'}} />
                    <span>{sucursal.direccion}</span>
                  </p>
                  <p style={{color: '#4b5563', fontSize: '15px', display: 'flex', alignItems: 'center', gap: '10px'}}>
                    <Phone size={18} style={{color: '#6b7280', flexShrink: 0}} />
                    <span>{sucursal.telefono}</span>
                  </p>
                  <p style={{color: '#4b5563', fontSize: '15px', display: 'flex', alignItems: 'center', gap: '10px'}}>
                    <Clock size={18} style={{color: '#6b7280', flexShrink: 0}} />
                    <span>{sucursal.horario}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactoPage;