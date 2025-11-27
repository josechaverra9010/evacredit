import React, { useEffect, useState } from 'react';
import {  
  FaEye, 
  FaHeart, 
  FaAward, 
  FaShieldAlt, 
  FaLock, 
  FaTrophy,
  FaCheckCircle,
  FaUsers,
  FaDollarSign,
  FaChartLine
} from 'react-icons/fa';

const NosotrosPage = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const teamMembers = [
    {
      initials: 'JR',
      name: 'Juan Rodríguez',
      position: 'CEO & Fundador',
      experience: '20+ años en banca'
    },
    {
      initials: 'MG',
      name: 'María González',
      position: 'Directora Financiera',
      experience: '15+ años en finanzas'
    },
    {
      initials: 'CL',
      name: 'Carlos López',
      position: 'Director de Créditos',
      experience: '18+ años en crédito'
    },
    {
      initials: 'AM',
      name: 'Ana Martínez',
      position: 'Directora de Inversiones',
      experience: '12+ años en mercados'
    }
  ];

  const certifications = [
    { icon: <FaAward />, name: 'CNBV', desc: 'Regulados' },
    { icon: <FaShieldAlt />, name: 'ISO 27001', desc: 'Seguridad' },
    { icon: <FaLock />, name: 'PCI DSS', desc: 'Datos' },
    { icon: <FaTrophy />, name: 'CONDUSEF', desc: 'Certificado' }
  ];

  const values = [
    'Integridad',
    'Transparencia',
    'Excelencia',
    'Innovación',
    'Compromiso'
  ];

  const timeline = [
    { year: '2008', title: 'Fundación', desc: 'Inicio de operaciones con 5 colaboradores' },
    { year: '2012', title: 'Expansión', desc: 'Apertura de nuevas sucursales' },
    { year: '2018', title: 'Transformación Digital', desc: 'Lanzamiento de plataforma online' },
    { year: '2024', title: 'Líder del Mercado', desc: '15,000+ clientes activos' }
  ];

  const fadeInStyle = {
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
    transition: 'all 0.8s ease-out'
  };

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
            transform: translateX(30px);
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
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out;
        }

        .animate-slideInRight {
          animation: slideInRight 0.8s ease-out;
        }

        .animate-scaleIn {
          animation: scaleIn 0.6s ease-out;
        }

        .card-hover {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .card-hover:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px -12px rgba(0, 0, 0, 0.15);
        }

        .icon-hover {
          transition: all 0.3s ease;
        }

        .icon-hover:hover {
          transform: rotate(360deg) scale(1.1);
        }

        .team-card {
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .team-card:hover {
          transform: translateY(-10px);
        }

        .team-card:hover .team-avatar {
          transform: scale(1.1);
          box-shadow: 0 15px 30px -10px rgba(234, 179, 8, 0.4);
        }

        .team-avatar {
          transition: all 0.4s ease;
        }

        .timeline-item {
          transition: all 0.3s ease;
        }

        .timeline-item:hover {
          transform: scale(1.05);
        }

        .timeline-item:hover .timeline-badge {
          animation: pulse 1s infinite;
        }

        .stat-number {
          transition: all 0.3s ease;
        }

        .stat-card:hover .stat-number {
          transform: scale(1.1);
          color: #92400e;
        }

        .btn-gradient {
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .btn-gradient::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
          transition: left 0.5s ease;
        }

        .btn-gradient:hover::before {
          left: 100%;
        }

        .btn-gradient:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px -5px rgba(234, 179, 8, 0.5);
        }

        .value-item {
          transition: all 0.2s ease;
        }

        .value-item:hover {
          transform: translateX(5px);
          color: #eab308;
        }
      `}</style>

      {/* Hero */}
      <section style={{background: 'linear-gradient(135deg, #000 0%, #1f2937 50%, #000 100%)', color: '#fff', padding: '80px 16px', textAlign: 'center', position: 'relative', overflow: 'hidden'}}>
        <div style={{maxWidth: '80rem', margin: '0 auto', position: 'relative', zIndex: 1}}>
          <h1 className="animate-fadeInUp" style={{fontSize: '56px', fontWeight: 'bold', marginBottom: '24px', lineHeight: '1.2'}}>
            Conoce <span style={{color: '#facc15', textShadow: '0 0 30px rgba(250, 204, 21, 0.5)'}}>Ebacredits</span>
          </h1>
          <p className="animate-fadeInUp" style={{fontSize: '22px', color: '#d1d5db', maxWidth: '48rem', margin: '0 auto', animationDelay: '0.2s'}}>
            15 años transformando vidas a través de soluciones financieras inteligentes
          </p>
        </div>
        <div style={{position: 'absolute', top: '20%', left: '10%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(250, 204, 21, 0.1) 0%, transparent 70%)', borderRadius: '50%'}}></div>
        <div style={{position: 'absolute', bottom: '20%', right: '10%', width: '200px', height: '200px', background: 'radial-gradient(circle, rgba(250, 204, 21, 0.08) 0%, transparent 70%)', borderRadius: '50%'}}></div>
      </section>

      {/* Historia */}
      <section style={{padding: '80px 16px', backgroundColor: '#fff'}}>
        <div style={{maxWidth: '80rem', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '64px', alignItems: 'center'}}>
          <div style={fadeInStyle}>
            <h2 style={{fontSize: '42px', fontWeight: 'bold', marginBottom: '32px', lineHeight: '1.2'}}>
              Nuestra <span style={{color: '#eab308', position: 'relative'}}>
                Historia
                <div style={{position: 'absolute', bottom: '-8px', left: 0, width: '100%', height: '4px', background: 'linear-gradient(to right, #facc15, transparent)'}}></div>
              </span>
            </h2>
            <p style={{color: '#4b5563', marginBottom: '20px', lineHeight: '1.8', fontSize: '16px'}}>
              Fundada en 2008, Ebacredits nació con la visión de democratizar el acceso a servicios financieros de calidad. 
              Comenzamos como una pequeña institución con un gran sueño: ayudar a las personas a alcanzar sus metas financieras.
            </p>
            <p style={{color: '#4b5563', marginBottom: '20px', lineHeight: '1.8', fontSize: '16px'}}>
              Hoy, después de más de 15 años, nos enorgullece haber ayudado a más de 15,000 clientes a obtener créditos 
              para sus proyectos y a hacer crecer su patrimonio a través de inversiones inteligentes.
            </p>
            <p style={{color: '#4b5563', lineHeight: '1.8', fontSize: '16px'}}>
              Nuestra experiencia, respaldo y compromiso con la excelencia nos han convertido en uno de los líderes 
              del sector financiero en Colombia.
            </p>
          </div>
          <div className="animate-slideInRight" style={{borderRadius: '20px', padding: '40px', background: 'linear-gradient(135deg, #fef3c7 0%, #fef9e7 100%)', boxShadow: '0 20px 40px -10px rgba(234, 179, 8, 0.2)'}}>
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '32px', textAlign: 'center'}}>
              <div className="stat-card">
                <FaChartLine style={{fontSize: '32px', color: '#b45309', marginBottom: '16px'}} />
                <p className="stat-number" style={{fontSize: '52px', fontWeight: 'bold', color: '#b45309', marginBottom: '12px'}}>15+</p>
                <p style={{color: '#4b5563', fontSize: '15px', fontWeight: '500'}}>Años de experiencia</p>
              </div>
              <div className="stat-card">
                <FaUsers style={{fontSize: '32px', color: '#b45309', marginBottom: '16px'}} />
                <p className="stat-number" style={{fontSize: '52px', fontWeight: 'bold', color: '#b45309', marginBottom: '12px'}}>15K+</p>
                <p style={{color: '#4b5563', fontSize: '15px', fontWeight: '500'}}>Clientes satisfechos</p>
              </div>
              <div className="stat-card">
                <FaDollarSign style={{fontSize: '32px', color: '#b45309', marginBottom: '16px'}} />
                <p className="stat-number" style={{fontSize: '52px', fontWeight: 'bold', color: '#b45309', marginBottom: '12px'}}>$500M+</p>
                <p style={{color: '#4b5563', fontSize: '15px', fontWeight: '500'}}>Desembolsado</p>
              </div>
              <div className="stat-card">
                <FaTrophy style={{fontSize: '32px', color: '#b45309', marginBottom: '16px'}} />
                <p className="stat-number" style={{fontSize: '52px', fontWeight: 'bold', color: '#b45309', marginBottom: '12px'}}>98%</p>
                <p style={{color: '#4b5563', fontSize: '15px', fontWeight: '500'}}>Satisfacción</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Misión, Visión, Valores */}
      <section style={{padding: '80px 16px', backgroundColor: '#f9fafb'}}>
        <div style={{maxWidth: '80rem', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px'}}>
          {/* Misión */}
          <div className="card-hover" style={{backgroundColor: '#fff', borderRadius: '16px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', padding: '40px', border: '1px solid #f3f4f6'}}>
            <div className="icon-hover" style={{width: '72px', height: '72px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '28px', background: 'linear-gradient(135deg, #facc15 0%, #eab308 100%)', boxShadow: '0 10px 20px -5px rgba(234, 179, 8, 0.3)'}}>
              
            </div>
            <h3 style={{fontSize: '26px', fontWeight: 'bold', marginBottom: '20px', color: '#111827'}}>Misión</h3>
            <p style={{color: '#4b5563', lineHeight: '1.8', fontSize: '15px'}}>
              Empoderar a las empresas y emprendedores colombianos con soluciones financieras innovadoras y personalizadas, impulsando su crecimiento sostenible y generando un impacto positivo en la sociedad.
            </p>
          </div>

          {/* Visión */}
          <div className="card-hover" style={{backgroundColor: '#fff', borderRadius: '16px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', padding: '40px', border: '1px solid #f3f4f6'}}>
            <div className="icon-hover" style={{width: '72px', height: '72px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '28px', background: 'linear-gradient(135deg, #facc15 0%, #eab308 100%)', boxShadow: '0 10px 20px -5px rgba(234, 179, 8, 0.3)'}}>
              <FaEye style={{fontSize: '36px', color: '#000'}} />
            </div>
            <h3 style={{fontSize: '26px', fontWeight: 'bold', marginBottom: '20px', color: '#111827'}}>Visión</h3>
            <p style={{color: '#4b5563', lineHeight: '1.8', fontSize: '15px'}}>
              Ser la empresa de servicios financieros líder en Colombia, reconocida por su excelencia, compromiso social y contribución al desarrollo económico del país.
            </p>
          </div>

          {/* Valores */}
          <div className="card-hover" style={{backgroundColor: '#fff', borderRadius: '16px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', padding: '40px', border: '1px solid #f3f4f6'}}>
            <div className="icon-hover" style={{width: '72px', height: '72px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '28px', background: 'linear-gradient(135deg, #facc15 0%, #eab308 100%)', boxShadow: '0 10px 20px -5px rgba(234, 179, 8, 0.3)'}}>
              <FaHeart style={{fontSize: '36px', color: '#000'}} />
            </div>
            <h3 style={{fontSize: '26px', fontWeight: 'bold', marginBottom: '20px', color: '#111827'}}>Valores</h3>
            <ul style={{color: '#4b5563', display: 'flex', flexDirection: 'column', gap: '12px'}}>
              {values.map((value, index) => (
                <li key={index} className="value-item" style={{display: 'flex', alignItems: 'center', fontSize: '15px', fontWeight: '500'}}>
                  <FaCheckCircle style={{color: '#eab308', marginRight: '12px', fontSize: '18px'}} />
                  {value}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Equipo Directivo */}
      <section style={{padding: '80px 16px', backgroundColor: '#fff'}}>
        <div style={{maxWidth: '80rem', margin: '0 auto'}}>
          <div style={{textAlign: 'center', marginBottom: '64px'}}>
            <h2 style={{fontSize: '42px', fontWeight: 'bold', marginBottom: '20px'}}>
              Nuestro <span style={{color: '#eab308'}}>Equipo</span>
            </h2>
            <p style={{color: '#4b5563', fontSize: '19px', fontWeight: '400'}}>Líderes con amplia experiencia en el sector financiero</p>
          </div>

          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '40px', textAlign: 'center'}}>
            {teamMembers.map((member, index) => (
              <div key={index} className="team-card">
                <div className="team-avatar" style={{width: '140px', height: '140px', borderRadius: '50%', margin: '0 auto 20px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#000', fontSize: '36px', fontWeight: 'bold', background: 'linear-gradient(135deg, #facc15 0%, #eab308 100%)', boxShadow: '0 10px 30px -5px rgba(234, 179, 8, 0.3)', border: '4px solid #fff'}}>
                  {member.initials}
                </div>
                <h3 style={{fontWeight: 'bold', fontSize: '19px', marginBottom: '8px', color: '#111827'}}>{member.name}</h3>
                <p style={{color: '#eab308', fontSize: '15px', marginBottom: '12px', fontWeight: '600'}}>{member.position}</p>
                <p style={{fontSize: '13px', color: '#6b7280', fontWeight: '500'}}>{member.experience}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certificaciones */}
      <section style={{padding: '80px 16px', backgroundColor: '#f9fafb'}}>
        <div style={{maxWidth: '80rem', margin: '0 auto'}}>
          <div style={{textAlign: 'center', marginBottom: '64px'}}>
            <h2 style={{fontSize: '42px', fontWeight: 'bold', marginBottom: '20px'}}>
              Certificaciones y <span style={{color: '#eab308'}}>Regulaciones</span>
            </h2>
            <p style={{color: '#4b5563', fontSize: '19px'}}>Cumplimos con los más altos estándares de la industria</p>
          </div>

          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '32px'}}>
            {certifications.map((cert, index) => (
              <div key={index} className="card-hover" style={{backgroundColor: '#fff', borderRadius: '16px', padding: '32px', textAlign: 'center', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', border: '1px solid #f3f4f6'}}>
                <div className="icon-hover" style={{fontSize: '56px', marginBottom: '20px', color: '#eab308', display: 'inline-block'}}>
                  {cert.icon}
                </div>
                <p style={{fontWeight: 'bold', marginBottom: '8px', fontSize: '18px', color: '#111827'}}>{cert.name}</p>
                <p style={{fontSize: '14px', color: '#6b7280'}}>{cert.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section style={{padding: '80px 16px', backgroundColor: '#fff'}}>
        <div style={{maxWidth: '80rem', margin: '0 auto'}}>
          <div style={{textAlign: 'center', marginBottom: '64px'}}>
            <h2 style={{fontSize: '42px', fontWeight: 'bold', marginBottom: '20px'}}>
              Nuestra <span style={{color: '#eab308'}}>Trayectoria</span>
            </h2>
          </div>

          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '32px'}}>
            {timeline.map((item, index) => (
              <div key={index} className="timeline-item" style={{textAlign: 'center'}}>
                <div className="timeline-badge" style={{width: '90px', height: '90px', borderRadius: '50%', margin: '0 auto 24px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '20px', fontWeight: 'bold', backgroundColor: '#eab308', boxShadow: '0 10px 25px -5px rgba(234, 179, 8, 0.4)', border: '4px solid #fef3c7'}}>
                  {item.year}
                </div>
                <h4 style={{fontWeight: 'bold', marginBottom: '12px', fontSize: '18px', color: '#111827'}}>{item.title}</h4>
                <p style={{fontSize: '14px', color: '#6b7280', lineHeight: '1.6'}}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{background: 'linear-gradient(135deg, #000 0%, #1f2937 50%, #000 100%)', color: '#fff', padding: '80px 16px', textAlign: 'center', position: 'relative', overflow: 'hidden'}}>
        <div style={{maxWidth: '56rem', margin: '0 auto', position: 'relative', zIndex: 1}}>
          <h2 style={{fontSize: '42px', fontWeight: 'bold', marginBottom: '28px'}}>¿Listo para Comenzar?</h2>
          <p style={{fontSize: '20px', color: '#d1d5db', marginBottom: '40px'}}>Únete a miles de clientes que confían en nosotros</p>
          <button 
            onClick={() => window.location.href = '/registro'}
            className="btn-gradient"
            style={{color: '#000', padding: '18px 40px', borderRadius: '12px', fontWeight: 'bold', fontSize: '18px', border: 'none', background: 'linear-gradient(135deg, #facc15 0%, #eab308 100%)', cursor: 'pointer', boxShadow: '0 10px 30px -5px rgba(234, 179, 8, 0.4)'}}
          >
            Crear Cuenta Gratis
          </button>
        </div>
        <div style={{position: 'absolute', top: '30%', left: '5%', width: '250px', height: '250px', background: 'radial-gradient(circle, rgba(250, 204, 21, 0.1) 0%, transparent 70%)', borderRadius: '50%'}}></div>
        <div style={{position: 'absolute', bottom: '30%', right: '5%', width: '200px', height: '200px', background: 'radial-gradient(circle, rgba(250, 204, 21, 0.08) 0%, transparent 70%)', borderRadius: '50%'}}></div>
      </section>
    </div>
  );
};

export default NosotrosPage;