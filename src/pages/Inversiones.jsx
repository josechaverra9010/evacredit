import React, { useState } from 'react';

const InversionesPage = () => {
  const [invAmount, setInvAmount] = useState(50000);
  const [monthlyContribution, setMonthlyContribution] = useState(1000);
  const [invYears, setInvYears] = useState(5);
  const [invRate, setInvRate] = useState(10);

  const productos = [
    {
      id: 1,
      nombre: 'Fondo de Inversión Conservador',
      tipo: 'fondo',
      descripcion: 'Ideal para inversores que buscan seguridad y liquidez con rendimientos estables.',
      rentabilidad_anual: 7.5,
      monto_minimo: 10000,
      plazo_minimo: 3,
      riesgo: 'bajo'
    },
    {
      id: 2,
      nombre: 'Bonos Corporativos AAA',
      tipo: 'bono',
      descripcion: 'Inversión en empresas de alta calificación crediticia con pagos periódicos.',
      rentabilidad_anual: 9.8,
      monto_minimo: 25000,
      plazo_minimo: 12,
      riesgo: 'medio'
    },
    {
      id: 3,
      nombre: 'Fondo de Renta Variable',
      tipo: 'fondo',
      descripcion: 'Exposición a mercados accionarios con alto potencial de crecimiento.',
      rentabilidad_anual: 14.2,
      monto_minimo: 50000,
      plazo_minimo: 24,
      riesgo: 'alto'
    },
    {
      id: 4,
      nombre: 'Plazo Fijo Garantizado',
      tipo: 'plazo_fijo',
      descripcion: 'Tasa fija garantizada, capital protegido y sin comisiones.',
      rentabilidad_anual: 6.5,
      monto_minimo: 5000,
      plazo_minimo: 6,
      riesgo: 'bajo'
    },
    {
      id: 5,
      nombre: 'Fondo Mixto Balanceado',
      tipo: 'fondo',
      descripcion: 'Combinación equilibrada de renta fija y variable para diversificación óptima.',
      rentabilidad_anual: 11.5,
      monto_minimo: 20000,
      plazo_minimo: 12,
      riesgo: 'medio'
    },
    {
      id: 6,
      nombre: 'Portafolio Agresivo Premium',
      tipo: 'fondo',
      descripcion: 'Máximo potencial de rendimiento para inversores experimentados.',
      rentabilidad_anual: 18.0,
      monto_minimo: 100000,
      plazo_minimo: 36,
      riesgo: 'alto'
    }
  ];

  const perfiles = [
    {
      nombre: 'Conservador',
      emoji: '🛡️',
      descripcion: 'Prioriza la seguridad del capital sobre altos rendimientos',
      rentabilidad: '5% - 8%',
      riesgo: 'Bajo',
      horizonte: 'Corto plazo',
      nota: 'Ideal para preservar patrimonio',
      color: '#dcfce7'
    },
    {
      nombre: 'Moderado',
      emoji: '⚖️',
      descripcion: 'Busca equilibrio entre rendimiento y seguridad',
      rentabilidad: '8% - 12%',
      riesgo: 'Medio',
      horizonte: 'Mediano plazo',
      nota: 'Perfil más común entre inversores',
      color: '#fefce8'
    },
    {
      nombre: 'Agresivo',
      emoji: '📈',
      descripcion: 'Busca maximizar rendimientos aceptando mayor riesgo',
      rentabilidad: '12% - 20%+',
      riesgo: 'Alto',
      horizonte: 'Largo plazo',
      nota: 'Para inversores experimentados',
      color: '#fef2f2'
    }
  ];

  const ventajas = [
    { emoji: '👨‍💼', titulo: 'Asesores Expertos', desc: 'Equipo certificado con más de 15 años de experiencia' },
    { emoji: '📊', titulo: 'Diversificación', desc: 'Portafolios balanceados para minimizar riesgos' },
    { emoji: '📱', titulo: 'App Móvil', desc: 'Monitorea tus inversiones desde cualquier lugar' },
    { emoji: '💰', titulo: 'Sin Comisiones Ocultas', desc: 'Transparencia total en todas las operaciones' }
  ];

  const calculateInvestment = () => {
    const principal = invAmount;
    const monthly = monthlyContribution;
    const years = invYears;
    const rate = invRate / 100;
    
    const months = years * 12;
    const monthlyRate = rate / 12;
    
    const futureValuePrincipal = principal * Math.pow(1 + rate, years);
    
    let futureValueContributions = 0;
    if (monthly > 0 && monthlyRate > 0) {
      futureValueContributions = monthly * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate);
    }
    
    const totalInvested = principal + (monthly * months);
    const finalValue = futureValuePrincipal + futureValueContributions;
    const profit = finalValue - totalInvested;
    
    return { totalInvested, profit, finalValue };
  };

  const { totalInvested, profit, finalValue } = calculateInvestment();

  const getRiesgoColor = (riesgo) => {
    switch(riesgo) {
      case 'bajo': return '#16a34a';
      case 'medio': return '#ca8a04';
      case 'alto': return '#dc2626';
      default: return '#4b5563';
    }
  };

  return (
    <div style={{minHeight: '100vh', backgroundColor: '#f9fafb', fontFamily: 'system-ui, -apple-system, sans-serif'}}>
      <style>{`
        input:focus {
          outline: none;
          border-color: #eab308 !important;
        }
        input[type="range"] {
          cursor: pointer;
        }
      `}</style>

      {/* Hero Section */}
      <section style={{background: 'linear-gradient(to right, #000, #1f2937, #000)', color: '#fff', padding: '64px 16px', textAlign: 'center'}}>
        <div style={{maxWidth: '80rem', margin: '0 auto'}}>
          <h1 style={{fontSize: '48px', fontWeight: 'bold', marginBottom: '16px'}}>
            Haz Crecer tu <span style={{color: '#facc15'}}>Patrimonio</span>
          </h1>
          <p style={{fontSize: '20px', color: '#d1d5db', maxWidth: '48rem', margin: '0 auto'}}>
            Inversiones seguras y rentables con asesoría personalizada
          </p>
        </div>
      </section>

      {/* Productos de Inversión */}
      <section style={{padding: '64px 16px', backgroundColor: '#f9fafb'}}>
        <div style={{maxWidth: '80rem', margin: '0 auto'}}>
          <div style={{textAlign: 'center', marginBottom: '48px'}}>
            <h2 style={{fontSize: '36px', fontWeight: 'bold', marginBottom: '16px'}}>
              Productos de <span style={{color: '#eab308'}}>Inversión</span>
            </h2>
            <p style={{color: '#4b5563', fontSize: '18px'}}>Encuentra la opción perfecta para tu perfil</p>
          </div>

          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px'}}>
            {productos.map((producto) => (
              <div key={producto.id} style={{backgroundColor: '#fff', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', overflow: 'hidden', transition: 'all 0.3s', cursor: 'pointer'}}>
                <div style={{padding: '24px', background: 'linear-gradient(to right, #facc15, #eab308)'}}>
                  <h3 style={{fontSize: '24px', fontWeight: 'bold', color: '#000'}}>{producto.nombre}</h3>
                  <p style={{color: '#000', fontSize: '14px', marginTop: '4px', textTransform: 'capitalize'}}>{producto.tipo.replace('_', ' ')}</p>
                </div>
                
                <div style={{padding: '24px'}}>
                  <div style={{textAlign: 'center', marginBottom: '24px'}}>
                    <p style={{color: '#4b5563', fontSize: '14px', marginBottom: '8px'}}>Rentabilidad Anual</p>
                    <p style={{fontSize: '48px', fontWeight: 'bold', color: '#ca8a04'}}>{producto.rentabilidad_anual.toFixed(2)}%</p>
                  </div>

                  <p style={{color: '#4b5563', marginBottom: '24px', fontSize: '14px'}}>{producto.descripcion}</p>
                  
                  <div style={{display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px'}}>
                    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #e5e7eb', paddingBottom: '8px'}}>
                      <span style={{color: '#4b5563'}}>Inversión Mínima:</span>
                      <span style={{fontWeight: 'bold'}}>${producto.monto_minimo.toLocaleString()}</span>
                    </div>
                    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #e5e7eb', paddingBottom: '8px'}}>
                      <span style={{color: '#4b5563'}}>Plazo Mínimo:</span>
                      <span style={{fontWeight: 'bold'}}>{producto.plazo_minimo} meses</span>
                    </div>
                    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #e5e7eb', paddingBottom: '8px'}}>
                      <span style={{color: '#4b5563'}}>Nivel de Riesgo:</span>
                      <span style={{fontWeight: 'bold', textTransform: 'capitalize', color: getRiesgoColor(producto.riesgo)}}>
                        {producto.riesgo}
                      </span>
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => window.location.href = `/invertir?producto=${producto.id}`}
                    style={{color: '#000', padding: '12px 24px', borderRadius: '8px', fontWeight: 'bold', background: 'linear-gradient(to right, #facc15, #eab308)', border: 'none', width: '100%', cursor: 'pointer', transition: 'all 0.3s'}}
                  >
                    Invertir Ahora →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Perfiles de Riesgo */}
      <section style={{padding: '64px 16px', backgroundColor: '#fff'}}>
        <div style={{maxWidth: '80rem', margin: '0 auto'}}>
          <div style={{textAlign: 'center', marginBottom: '48px'}}>
            <h2 style={{fontSize: '36px', fontWeight: 'bold', marginBottom: '16px'}}>
              Encuentra tu <span style={{color: '#eab308'}}>Perfil de Inversión</span>
            </h2>
            <p style={{color: '#4b5563', fontSize: '18px'}}>Cada inversor es único, conoce cuál es tu perfil</p>
          </div>

          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px'}}>
            {perfiles.map((perfil, idx) => (
              <div key={idx} style={{borderRadius: '12px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', padding: '32px', background: `linear-gradient(to bottom right, ${perfil.color}, white)`}}>
                <div style={{textAlign: 'center', marginBottom: '24px'}}>
                  <div style={{fontSize: '48px', marginBottom: '16px'}}>{perfil.emoji}</div>
                  <h3 style={{fontSize: '24px', fontWeight: 'bold'}}>{perfil.nombre}</h3>
                </div>
                <p style={{color: '#4b5563', marginBottom: '16px'}}>{perfil.descripcion}</p>
                <ul style={{display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '24px'}}>
                  <li style={{display: 'flex', alignItems: 'flex-start', fontSize: '14px'}}>
                    <span style={{marginRight: '8px', marginTop: '2px'}}>✓</span>
                    <span>Rentabilidad: {perfil.rentabilidad}</span>
                  </li>
                  <li style={{display: 'flex', alignItems: 'flex-start', fontSize: '14px'}}>
                    <span style={{marginRight: '8px', marginTop: '2px'}}>✓</span>
                    <span>Riesgo: {perfil.riesgo}</span>
                  </li>
                  <li style={{display: 'flex', alignItems: 'flex-start', fontSize: '14px'}}>
                    <span style={{marginRight: '8px', marginTop: '2px'}}>✓</span>
                    <span>Horizonte: {perfil.horizonte}</span>
                  </li>
                </ul>
                <p style={{fontSize: '14px', color: '#6b7280', fontStyle: 'italic'}}>{perfil.nota}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Calculadora de Inversión */}
      <section style={{padding: '64px 16px', backgroundColor: '#f9fafb'}}>
        <div style={{maxWidth: '56rem', margin: '0 auto'}}>
          <div style={{textAlign: 'center', marginBottom: '48px'}}>
            <h2 style={{fontSize: '36px', fontWeight: 'bold', marginBottom: '16px'}}>
              Calculadora de <span style={{color: '#eab308'}}>Inversión</span>
            </h2>
            <p style={{color: '#4b5563', fontSize: '18px'}}>Proyecta el crecimiento de tu inversión</p>
          </div>

          <div style={{backgroundColor: '#fff', borderRadius: '12px', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)', padding: '32px', border: '2px solid #facc15'}}>
            <div style={{display: 'flex', flexDirection: 'column', gap: '24px'}}>
              <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px'}}>
                <div>
                  <label style={{display: 'block', color: '#1f2937', fontWeight: '600', marginBottom: '8px'}}>Monto Inicial</label>
                  <div style={{position: 'relative'}}>
                    <span style={{position: 'absolute', left: '12px', top: '12px', color: '#6b7280'}}>$</span>
                    <input
                      type="number"
                      value={invAmount}
                      onChange={(e) => setInvAmount(Number(e.target.value))}
                      min="5000"
                      step="1000"
                      style={{width: '100%', paddingLeft: '32px', paddingRight: '16px', padding: '12px 16px', paddingLeft: '32px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px', boxSizing: 'border-box'}}
                    />
                  </div>
                </div>

                <div>
                  <label style={{display: 'block', color: '#1f2937', fontWeight: '600', marginBottom: '8px'}}>Aportación Mensual</label>
                  <div style={{position: 'relative'}}>
                    <span style={{position: 'absolute', left: '12px', top: '12px', color: '#6b7280'}}>$</span>
                    <input
                      type="number"
                      value={monthlyContribution}
                      onChange={(e) => setMonthlyContribution(Number(e.target.value))}
                      min="0"
                      step="100"
                      style={{width: '100%', paddingLeft: '32px', paddingRight: '16px', padding: '12px 16px', paddingLeft: '32px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px', boxSizing: 'border-box'}}
                    />
                  </div>
                </div>
              </div>

              <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px'}}>
                <div>
                  <label style={{display: 'block', color: '#1f2937', fontWeight: '600', marginBottom: '8px'}}>Plazo (años)</label>
                  <input
                    type="range"
                    min="1"
                    max="20"
                    value={invYears}
                    onChange={(e) => setInvYears(Number(e.target.value))}
                    step="1"
                    style={{width: '100%', height: '8px', backgroundColor: '#e5e7eb', borderRadius: '4px', accentColor: '#eab308'}}
                  />
                  <div style={{fontSize: '24px', fontWeight: 'bold', color: '#ca8a04', marginTop: '8px'}}>{invYears} años</div>
                </div>

                <div>
                  <label style={{display: 'block', color: '#1f2937', fontWeight: '600', marginBottom: '8px'}}>Rentabilidad Anual (%)</label>
                  <input
                    type="range"
                    min="5"
                    max="20"
                    value={invRate}
                    onChange={(e) => setInvRate(Number(e.target.value))}
                    step="0.5"
                    style={{width: '100%', height: '8px', backgroundColor: '#e5e7eb', borderRadius: '4px', accentColor: '#eab308'}}
                  />
                  <div style={{fontSize: '24px', fontWeight: 'bold', color: '#ca8a04', marginTop: '8px'}}>{invRate.toFixed(1)}%</div>
                </div>
              </div>

              <div style={{backgroundColor: '#000', color: '#fff', padding: '32px', borderRadius: '8px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '24px'}}>
                <div>
                  <p style={{fontSize: '14px', color: '#facc15', marginBottom: '8px'}}>Total Invertido</p>
                  <p style={{fontSize: '32px', fontWeight: 'bold'}}>${Math.round(totalInvested).toLocaleString()}</p>
                </div>
                <div>
                  <p style={{fontSize: '14px', color: '#4ade80', marginBottom: '8px'}}>Ganancia</p>
                  <p style={{fontSize: '32px', fontWeight: 'bold', color: '#4ade80'}}>${Math.round(profit).toLocaleString()}</p>
                </div>
                <div>
                  <p style={{fontSize: '14px', color: '#facc15', marginBottom: '8px'}}>Valor Final</p>
                  <p style={{fontSize: '32px', fontWeight: 'bold'}}>${Math.round(finalValue).toLocaleString()}</p>
                </div>
              </div>
            </div>

            <button 
              onClick={() => window.location.href = '/invertir'}
              style={{color: '#000', padding: '16px 32px', borderRadius: '8px', fontWeight: 'bold', background: 'linear-gradient(to right, #facc15, #eab308)', border: 'none', width: '100%', cursor: 'pointer', transition: 'all 0.3s', marginTop: '24px', fontSize: '16px'}}
            >
              Comenzar a Invertir
            </button>
          </div>
        </div>
      </section>

      {/* Ventajas */}
      <section style={{padding: '64px 16px', backgroundColor: '#fff'}}>
        <div style={{maxWidth: '80rem', margin: '0 auto'}}>
          <div style={{textAlign: 'center', marginBottom: '48px'}}>
            <h2 style={{fontSize: '36px', fontWeight: 'bold', marginBottom: '16px'}}>
              ¿Por Qué Invertir con <span style={{color: '#eab308'}}>Ebacredits?</span>
            </h2>
          </div>

          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px'}}>
            {ventajas.map((ventaja, idx) => (
              <div key={idx} style={{backgroundColor: '#f9fafb', borderRadius: '12px', padding: '24px', textAlign: 'center', transition: 'box-shadow 0.3s', cursor: 'pointer'}}>
                <div style={{fontSize: '40px', marginBottom: '16px'}}>{ventaja.emoji}</div>
                <h3 style={{fontWeight: 'bold', fontSize: '18px', marginBottom: '8px'}}>{ventaja.titulo}</h3>
                <p style={{fontSize: '14px', color: '#4b5563'}}>{ventaja.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default InversionesPage;