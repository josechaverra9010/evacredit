import React, { useState, useEffect } from 'react';

const EbacreditsApp = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [loanAmount, setLoanAmount] = useState(100000);
  const [loanTerm, setLoanTerm] = useState(12);
  const [loanRate, setLoanRate] = useState(12);
  const [invAmount, setInvAmount] = useState(50000);
  const [invTerm, setInvTerm] = useState(3);
  const [invRate, setInvRate] = useState(9);

  // --- 1. Estado para la Posición del Cursor (Seguimiento) ---
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 }); 
  
  // --- 2. Estado para el Efecto de Onda (Ripple) ---
  const [ripples, setRipples] = useState([]);

  useEffect(() => {
    // Inicialización de datos (sin cambios)
    setTestimonials([
      {
        id: 1,
        nombre_cliente: 'María González',
        cargo: 'Empresaria',
        testimonio: 'Excelente servicio, obtuve mi crédito en 24 horas. El proceso fue muy simple y los asesores muy profesionales.',
        calificacion: 5
      },
      {
        id: 2,
        nombre_cliente: 'Carlos Rodríguez',
        cargo: 'Ingeniero',
        testimonio: 'Las inversiones me han dado muy buenos rendimientos. Recomiendo totalmente Ebacredits para hacer crecer tu patrimonio.',
        calificacion: 5
      },
      {
        id: 3,
        nombre_cliente: 'Ana Martínez',
        cargo: 'Doctora',
        testimonio: 'Pude comprar mi casa gracias al crédito hipotecario. Las tasas son muy competitivas y el trato es excelente.',
        calificacion: 5
      }
    ]);

    // Listener para rastrear el mouse (Movimiento constante para el cursor)
    const handleMouseMove = (e) => {
        requestAnimationFrame(() => {
             setCursorPos({ x: e.clientX, y: e.clientY });
        });
    };
    
    // Listener para crear la onda al hacer clic
    const handleMouseDown = (e) => { 
        // Crea un nuevo ripple en la posición del click con un ID único
        const newRipple = { 
            id: Date.now(), 
            x: e.clientX, 
            y: e.clientY 
        };
        setRipples(prevRipples => [...prevRipples, newRipple]);

        // Elimina el ripple después de que la animación termine (700ms)
        setTimeout(() => {
            setRipples(prevRipples => prevRipples.filter(r => r.id !== newRipple.id));
        }, 700); 
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    
    // Función de limpieza
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
    };
  }, []);

  // =========================================================================
  // >>> FUNCIÓN DE BACKEND: Manejo de Leads (Contacto/Solicitud)
  // =========================================================================
  const handleLeadSubmission = async (interestType) => {
    // Solicitar datos básicos del usuario de forma simple
    const email = prompt("Por favor, ingresa tu correo electrónico para que te contactemos:");
    if (!email) return; // Cancelado
    
    const nombre = prompt("Por favor, ingresa tu nombre (opcional):") || '';

    // Validación simple de email
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) {
        alert("El formato del correo electrónico es inválido. Intenta de nuevo.");
        return;
    }

    const leadData = {
        email: email,
        nombre: nombre,
        tipo_interes: interestType
    };

    try {
        // Asume que el backend está en el puerto 8000 (como en main.py)
        const response = await fetch('http://localhost:8000/api/lead', { 
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(leadData),
        });

        const result = await response.json();
        
        if (response.ok) {
            alert(`¡Éxito! ${result.message}`); 
        } else {
            alert(`Error en la solicitud: ${result.detail || 'Error desconocido'}. Revisa la consola.`); 
            console.error('Detalles del error del backend:', result);
        }
    } catch (error) {
        console.error('Error al enviar el lead:', error);
        alert('Error de conexión con el servidor. Asegúrate de que main.py esté corriendo en el puerto 8000.');
    }
  };
  // =========================================================================
  

  const calculateLoan = () => {
    const rate = loanRate / 100 / 12;
    const payment = (loanAmount * rate * Math.pow(1 + rate, loanTerm)) / 
                   (Math.pow(1 + rate, loanTerm) - 1);
    return payment;
  };

  const calculateInvestment = () => {
    const rate = invRate / 100;
    const finalValue = invAmount * Math.pow(1 + rate, invTerm);
    const profit = finalValue - invAmount;
    return { finalValue, profit };
  };

  const monthlyPayment = calculateLoan();
  const { finalValue, profit } = calculateInvestment();

  // Iconos SVG profesionales (sin cambios)
  const WalletIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/>
      <path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/>
      <path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/>
    </svg>
  );

  const CreditCardIcon = () => (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="14" x="2" y="5" rx="2"/>
      <line x1="2" x2="22" y1="10" y2="10"/>
    </svg>
  );

  const TrendingUpIcon = () => (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/>
      <polyline points="16 7 22 7 22 13"/>
    </svg>
  );

  const CheckIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  );

  const ArrowRightIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" x2="19" y1="12" y2="12"/>
      <polyline points="12 5 19 12 12 19"/>
    </svg>
  );

  const StarIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="#facc15" stroke="#facc15" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>
  );

  const ZapIcon = () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
    </svg>
  );

  const ShieldIcon = () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>
    </svg>
  );

  const HeadphonesIcon = () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 18v-6a9 9 0 0 1 18 0v6"/>
      <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>
    </svg>
  );

  const AwardIcon = () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="6"/>
      <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>
    </svg>
  );

  const CalculatorIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="16" height="20" x="4" y="2" rx="2"/>
      <line x1="8" x2="16" y1="6" y2="6"/>
      <line x1="16" x2="16" y1="14" y2="18"/>
      <path d="M16 10h.01"/>
      <path d="M12 10h.01"/>
      <path d="M8 10h.01"/>
      <path d="M12 14h.01"/>
      <path d="M8 14h.01"/>
      <path d="M12 18h.01"/>
      <path d="M8 18h.01"/>
    </svg>
  );

  return (
    <div style={{minHeight: '100vh', backgroundColor: '#f9fafb', fontFamily: 'system-ui, -apple-system, sans-serif'}}>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        /* --- Importante: Oculta el cursor del sistema en toda la página --- */
        body {
          cursor: none;
        }

        /* --- Estilo para el Punto Central (sigue el cursor rápido) --- */
        .cursor-dot {
            position: fixed;
            width: 8px; 
            height: 8px;
            border-radius: 50%;
            background-color: #facc15; /* Color sólido dorado */
            pointer-events: none;
            z-index: 99999;
            transform: translate(-50%, -50%); /* Centra el punto */
            transition: transform 0.1s ease;
        }

        /* --- Estilo para el Anillo Exterior (el efecto de cola/lag) --- */
        .cursor-ring {
            position: fixed;
            width: 40px; 
            height: 40px;
            border-radius: 50%;
            border: 3px solid rgba(251, 191, 36, 0.8); /* Anillo dorado semi-transparente */
            pointer-events: none; 
            z-index: 99998;
            transform: translate(-50%, -50%); /* Centra el anillo */
            transition: 
                left 0.15s cubic-bezier(0.25, 0.46, 0.45, 0.94),
                top 0.15s cubic-bezier(0.25, 0.46, 0.45, 0.94),
                width 0.3s ease,
                height 0.3s ease;
            will-change: transform, left, top;
            /* Usa exclusion para que sea visible en fondos oscuros invirtiendo colores */
            mix-blend-mode: exclusion; 
        }
        
        /* Efecto al pasar sobre elementos interactivos (botones, links) */
        button:hover ~ .cursor-dot, 
        a:hover ~ .cursor-dot,
        input[type="range"]:hover ~ .cursor-dot {
            transform: translate(-50%, -50%) scale(2.5);
        }
        button:hover ~ .cursor-ring,
        a:hover ~ .cursor-ring,
        input[type="range"]:hover ~ .cursor-ring {
            width: 20px;
            height: 20px;
            border-width: 1px;
            opacity: 0.5;
        }
        
        /* --- Nuevo: Animación para el efecto de onda (Gota de Agua) --- */
        @keyframes water-ripple {
            0% {
                transform: translate(-50%, -50%) scale(0.1); /* Empieza pequeño */
                opacity: 1; /* Opacidad total al inicio */
                border-width: 4px; /* Borde visible */
            }
            50% {
                opacity: 0.5; 
                border-width: 2px;
            }
            100% {
                transform: translate(-50%, -50%) scale(1.5); /* Se expande rápido */
                opacity: 0; /* Desaparece */
                border-width: 0px;
            }
        }
        
        /* --- Nuevo: Estilo para el elemento Ripple --- */
        .water-ripple-effect {
            position: fixed;
            width: 100px; 
            height: 100px;
            border-radius: 50%;
            /* Borde sutil dorado/blanco */
            border: 4px solid rgba(251, 191, 36, 0.7); 
            background: transparent; 
            pointer-events: none; 
            z-index: 9997; /* Bajo el cursor */
            /* Animación de 0.7s con una curva para simular la gota */
            animation: water-ripple 0.7s cubic-bezier(0.2, 0.5, 0.8, 0.8) forwards; 
            will-change: transform, opacity, border;
        }

        /* ... Otros estilos (sin cambios) ... */
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-30px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(30px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .fade-in {
          animation: fadeIn 0.8s ease-out;
        }
        .slide-in-left {
          animation: slideInLeft 0.8s ease-out;
        }
        .slide-in-right {
          animation: slideInRight 0.8s ease-out;
        }
        .scale-in {
          animation: scaleIn 0.6s ease-out;
        }
        .service-card {
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .service-card:hover {
          transform: translateY(-12px);
          box-shadow: 0 25px 50px -12px rgba(234, 179, 8, 0.25);
        }
        .nav-link {
          position: relative;
          transition: color 0.3s;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 2px;
          background: linear-gradient(to right, #facc15, #eab308);
          transition: width 0.3s ease;
        }
        .nav-link:hover::after {
          width: 100%;
        }
        .nav-link:hover {
          color: #facc15 !important;
        }
        .btn-primary {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .btn-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 30px rgba(234, 179, 8, 0.4);
        }
        .btn-primary:active {
          transform: translateY(-1px);
        }
        .btn-secondary {
          transition: all 0.3s ease;
        }
        .btn-secondary:hover {
          background-color: #f3f4f6 !important;
          transform: translateY(-3px);
        }
        .stat-card {
          transition: all 0.3s ease;
          animation: float 3s ease-in-out infinite;
        }
        .stat-card:hover {
          transform: translateY(-5px) scale(1.05);
          box-shadow: 0 20px 40px rgba(234, 179, 8, 0.3);
        }
        .testimonial-card {
          transition: all 0.3s ease;
        }
        .testimonial-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px -10px rgba(0, 0, 0, 0.2);
        }
        .benefit-icon {
          transition: all 0.4s ease;
        }
        .benefit-icon:hover {
          transform: rotate(360deg) scale(1.15);
        }
        input[type="range"] {
          -webkit-appearance: none;
          appearance: none;
          background: transparent;
        }
        input[type="range"]::-webkit-slider-track {
          background: #e5e7eb;
          height: 8px;
          border-radius: 4px;
        }
        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: linear-gradient(135deg, #fbbf24, #eab308);
          cursor: pointer;
          margin-top: -6px;
          box-shadow: 0 2px 8px rgba(234, 179, 8, 0.4);
          transition: all 0.3s ease;
        }
        input[type="range"]::-webkit-slider-thumb:hover {
          transform: scale(1.2);
          box-shadow: 0 4px 12px rgba(234, 179, 8, 0.6);
        }
        input[type="range"]::-moz-range-track {
          background: #e5e7eb;
          height: 8px;
          border-radius: 4px;
        }
        input[type="range"]::-moz-range-thumb {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: linear-gradient(135deg, #fbbf24, #eab308);
          cursor: pointer;
          border: none;
          box-shadow: 0 2px 8px rgba(234, 179, 8, 0.4);
          transition: all 0.3s ease;
        }
        input[type="range"]::-moz-range-thumb:hover {
          transform: scale(1.2);
          box-shadow: 0 4px 12px rgba(234, 179, 8, 0.6);
        }
        .calculator-card {
          transition: all 0.4s ease;
        }
        .calculator-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 25px 50px -12px rgba(234, 179, 8, 0.3);
        }
        
        /* --- CSS PARA EL EFECTO DE OLA EN EL HERO --- */
        .hero-section {
          position: relative;
          overflow: hidden; 
          color: #fff;
          padding: 100px 24px;
          background-color: #000; 
          background-image: url('https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1600');
          background-size: cover;
          background-position: center;
          transition: filter 1s ease-out; 
          filter: none; 
        }

        .hero-content h1, .hero-content p {
            text-shadow: 0 0 10px rgba(0, 0, 0, 0.7); 
        }

        .hero-overlay {
            position: absolute;
            inset: 0;
            background: rgba(0, 0, 0, 0); 
            z-index: 1; 
            transition: background 0.8s cubic-bezier(0.4, 0, 0.2, 1); 
        }
        
        .hero-section:hover .hero-overlay {
             background: linear-gradient(135deg, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.6) 100%);
        }
        
        .hero-section::after {
          content: '';
          position: absolute;
          top: 0;
          left: -100%; 
          width: 300%; 
          height: 100%;
          z-index: 2; 
          opacity: 0; 
          
          background: linear-gradient(90deg, 
            rgba(255, 255, 255, 0) 0%, 
            rgba(251, 191, 36, 0.4) 33%, 
            rgba(251, 191, 36, 0.1) 66%, 
            rgba(255, 255, 255, 0) 100% 
          );
          
          clip-path: polygon(
            0% 0%, 
            10% 8%, 
            20% 0%, 
            30% 12%, 
            40% 0%, 
            50% 8%, 
            60% 0%, 
            70% 12%, 
            80% 0%, 
            90% 8%, 
            100% 0%, 
            100% 100%, 
            0% 100%
          );

          transition: transform 1.8s cubic-bezier(0.25, 1, 0.5, 1), opacity 0.5s ease-out; 
          transform: translateX(0); 
        }
        
        .hero-section:hover::after {
          transform: translateX(66.66%); 
          opacity: 1; 
        }

        .hero-content {
          position: relative;
          z-index: 10; 
        }
        /* ------------------------------------------- */
      `}</style>

      {/* Hero Section */}
      <section className="fade-in hero-section">
        
        {/* Overlay oscuro (Ahora transparente por defecto) */}
        <div className="hero-overlay" />
        
        {/* Contenido principal */}
        <div className="hero-content" style={{maxWidth: '80rem', margin: '0 auto', textAlign: 'center'}}>
          <div style={{textAlign: 'center'}}>
            <h1 style={{fontSize: '56px', fontWeight: '900', marginBottom: '24px', lineHeight: 1.1, letterSpacing: '-1px'}}>
              Tu Futuro Financiero <span style={{background: 'linear-gradient(135deg, #fbbf24 0%, #eab308 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>Comienza Aquí</span>
            </h1>
            <p style={{fontSize: '22px', marginBottom: '40px', color: '#e5e7eb', maxWidth: '48rem', margin: '0 auto 40px', lineHeight: '1.6'}}>
              Créditos flexibles e inversiones inteligentes diseñadas para alcanzar tus metas
            </p>
            <div style={{display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap'}}>
              <button 
                className="btn-primary" 
                onClick={() => handleLeadSubmission('Credito_Hero')} // CONECTADO AL BACKEND
                style={{display: 'flex', alignItems: 'center', gap: '10px', color: '#000', padding: '18px 36px', borderRadius: '12px', fontWeight: '700', fontSize: '18px', border: 'none', background: 'linear-gradient(135deg, #fbbf24, #eab308)', cursor: 'pointer', boxShadow: '0 8px 20px rgba(234, 179, 8, 0.4)'}}
              >
                <CreditCardIcon />
                Solicitar Crédito
              </button>
              <button 
                className="btn-secondary" 
                onClick={() => handleLeadSubmission('Inversion_Hero')} // CONECTADO AL BACKEND
                style={{display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: '#fff', color: '#000', padding: '18px 36px', borderRadius: '12px', fontWeight: '700', fontSize: '18px', border: 'none', cursor: 'pointer', boxShadow: '0 8px 20px rgba(255, 255, 255, 0.2)'}}
              >
                <TrendingUpIcon />
                Invertir Ahora
              </button>
            </div>
          </div>

          {/* Indicadores */}
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px', marginTop: '64px'}}>
            {[
              { label: 'Tasas desde', value: '8.00%' },
              { label: 'Clientes Activos', value: '15,000+' },
              { label: 'Rentabilidad hasta', value: '14%' },
              { label: 'Desembolsado', value: '$500M+' }
            ].map((item, idx) => (
              <div key={idx} className="stat-card scale-in" style={{backgroundColor: 'rgba(0,0,0,0.7)', borderRadius: '16px', padding: '24px', border: '2px solid #facc15', backdropFilter: 'blur(10px)', textAlign: 'center', animationDelay: `${idx * 0.1}s`}}>
                <div style={{color: '#facc15', fontSize: '14px', marginBottom: '8px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px'}}>{item.label}</div>
                <div style={{fontSize: '32px', fontWeight: '900'}}>{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Servicios */}
      <section id="creditos" style={{padding: '80px 24px', backgroundColor: '#f9fafb'}}>
        <div style={{maxWidth: '80rem', margin: '0 auto'}}>
          <div className="fade-in" style={{textAlign: 'center', marginBottom: '64px'}}>
            <h2 style={{fontSize: '42px', fontWeight: '900', marginBottom: '16px', letterSpacing: '-1px'}}>
              Nuestros <span style={{background: 'linear-gradient(135deg, #fbbf24 0%, #eab308 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>Servicios</span>
            </h2>
            <p style={{color: '#4b5563', fontSize: '20px'}}>Soluciones financieras completas para cada etapa de tu vida</p>
          </div>

          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px'}}>
            {/* Créditos */}
            <div className="service-card" style={{backgroundColor: '#fff', borderRadius: '20px', boxShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.1)', overflow: 'hidden', border: '1px solid #f3f4f6'}}>
              <div style={{padding: '32px', background: 'linear-gradient(135deg, #fbbf24 0%, #eab308 100%)'}}>
                <div style={{fontSize: '48px', color: '#000', marginBottom: '16px'}}>
                  <CreditCardIcon />
                </div>
                <h3 style={{fontSize: '28px', fontWeight: '900', color: '#000'}}>Créditos</h3>
              </div>
              <div style={{padding: '32px'}}>
                <p style={{color: '#6b7280', marginBottom: '28px', fontSize: '16px', lineHeight: '1.6'}}>Financia tus proyectos con las mejores condiciones del mercado</p>
                <div style={{marginBottom: '28px'}}>
                  {[
                    'Crédito Personal desde 6 meses',
                    'Hipotecario hasta 30 años',
                    'Empresarial para tu negocio',
                    'Vehicular 0 KM o seminuevo'
                  ].map((item, idx) => (
                    <div key={idx} style={{display: 'flex', alignItems: 'center', marginBottom: '14px'}}>
                      <span style={{color: '#eab308', marginRight: '12px', flexShrink: 0}}>
                        <CheckIcon />
                      </span>
                      <span style={{fontSize: '15px', color: '#374151'}}>{item}</span>
                    </div>
                  ))}
                </div>
                <button 
                  className="btn-primary" 
                  onClick={() => handleLeadSubmission('Credito_Servicio')} // CONECTADO AL BACKEND
                  style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: '#000', padding: '14px 24px', borderRadius: '12px', fontWeight: '700', background: 'linear-gradient(135deg, #fbbf24, #eab308)', border: 'none', width: '100%', cursor: 'pointer', fontSize: '15px'}}
                >
                  Ver Créditos
                  <ArrowRightIcon />
                </button>
              </div>
            </div>

            {/* Inversiones */}
            <div id="inversiones" className="service-card" style={{backgroundColor: '#fff', borderRadius: '20px', boxShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.1)', overflow: 'hidden', border: '1px solid #f3f4f6'}}>
              <div style={{padding: '32px', background: 'linear-gradient(135deg, #fbbf24 0%, #eab308 100%)'}}>
                <div style={{fontSize: '48px', color: '#000', marginBottom: '16px'}}>
                  <TrendingUpIcon />
                </div>
                <h3 style={{fontSize: '28px', fontWeight: '900', color: '#000'}}>Inversiones</h3>
              </div>
              <div style={{padding: '32px'}}>
                <p style={{color: '#6b7280', marginBottom: '28px', fontSize: '16px', lineHeight: '1.6'}}>Haz crecer tu patrimonio con estrategias personalizadas</p>
                <div style={{marginBottom: '28px'}}>
                  {[
                    'Fondos de inversión diversificados',
                    'Bonos corporativos AAA',
                    'Plazos fijos garantizados',
                    'Asesoría personalizada 24/7'
                  ].map((item, idx) => (
                    <div key={idx} style={{display: 'flex', alignItems: 'center', marginBottom: '14px'}}>
                      <span style={{color: '#eab308', marginRight: '12px', flexShrink: 0}}>
                        <CheckIcon />
                      </span>
                      <span style={{fontSize: '15px', color: '#374151'}}>{item}</span>
                    </div>
                  ))}
                </div>
                <button 
                  className="btn-primary" 
                  onClick={() => handleLeadSubmission('Inversion_Servicio')} // CONECTADO AL BACKEND
                  style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: '#000', padding: '14px 24px', borderRadius: '12px', fontWeight: '700', background: 'linear-gradient(135deg, #fbbf24, #eab308)', border: 'none', width: '100%', cursor: 'pointer', fontSize: '15px'}}
                >
                  Ver Inversiones
                  <ArrowRightIcon />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Calculadoras */}
      <section id="calculadoras" style={{padding: '80px 24px', backgroundColor: '#fff'}}>
        <div style={{maxWidth: '80rem', margin: '0 auto'}}>
          <div className="fade-in" style={{textAlign: 'center', marginBottom: '64px'}}>
            <h2 style={{fontSize: '42px', fontWeight: '900', marginBottom: '16px', letterSpacing: '-1px'}}>
              Calculadoras <span style={{background: 'linear-gradient(135deg, #fbbf24 0%, #eab308 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>Interactivas</span>
            </h2>
            <p style={{color: '#4b5563', fontSize: '20px'}}>Simula y planifica tu futuro financiero</p>
          </div>

          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px'}}>
            {/* Calculadora de Crédito */}
            <div className="calculator-card" style={{borderRadius: '20px', boxShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.1)', padding: '40px', border: '2px solid #facc15', background: 'linear-gradient(135deg, #fefce8 0%, #fff 100%)'}}>
              <h3 style={{fontSize: '26px', fontWeight: '900', marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '12px'}}>
                <CalculatorIcon />
                Calculadora de Crédito
              </h3>
              <div style={{display: 'flex', flexDirection: 'column', gap: '28px'}}>
                <div>
                  <label style={{display: 'block', color: '#111827', fontWeight: '700', marginBottom: '12px', fontSize: '15px'}}>Monto del Crédito</label>
                  <input 
                    type="range" 
                    min="5000" 
                    max="1000000" 
                    value={loanAmount}
                    step="5000"
                    onChange={(e) => setLoanAmount(Number(e.target.value))}
                    style={{width: '100%'}}
                  />
                  <div style={{fontSize: '28px', fontWeight: '900', color: '#ca8a04', marginTop: '12px'}}>
                    ${loanAmount.toLocaleString()}
                  </div>
                </div>
                <div>
                  <label style={{display: 'block', color: '#111827', fontWeight: '700', marginBottom: '12px', fontSize: '15px'}}>Plazo (meses)</label>
                  <input 
                    type="range" 
                    min="6" 
                    max="60" 
                    value={loanTerm}
                    step="6"
                    onChange={(e) => setLoanTerm(Number(e.target.value))}
                    style={{width: '100%'}}
                  />
                  <div style={{fontSize: '28px', fontWeight: '900', color: '#ca8a04', marginTop: '12px'}}>
                    {loanTerm} meses
                  </div>
                </div>
                <div>
                  <label style={{display: 'block', color: '#111827', fontWeight: '700', marginBottom: '12px', fontSize: '15px'}}>Tasa de Interés Anual</label>
                  <input 
                    type="range" 
                    min="8" 
                    max="24" 
                    value={loanRate}
                    step="0.5"
                    onChange={(e) => setLoanRate(Number(e.target.value))}
                    style={{width: '100%'}}
                  />
                  <div style={{fontSize: '28px', fontWeight: '900', color: '#ca8a04', marginTop: '12px'}}>
                    {loanRate.toFixed(1)}%
                  </div>
                </div>
                <div style={{backgroundColor: '#000', color: '#fff', padding: '28px', borderRadius: '16px'}}>
                  <div style={{fontSize: '14px', color: '#facc15', marginBottom: '12px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px'}}>Pago Mensual Estimado</div>
                  <div style={{fontSize: '42px', fontWeight: '900'}}>${Math.round(monthlyPayment).toLocaleString()}</div>
                </div>
                <button 
                  className="btn-primary" 
                  onClick={() => handleLeadSubmission('Credito_Calculadora')} // CONECTADO AL BACKEND
                  style={{color: '#000', padding: '16px 24px', borderRadius: '12px', fontWeight: '700', background: 'linear-gradient(135deg, #fbbf24, #eab308)', border: 'none', width: '100%', cursor: 'pointer', fontSize: '16px'}}
                >
                  Solicitar Crédito
                </button>
              </div>
            </div>

            {/* Calculadora de Inversión */}
            <div className="calculator-card" style={{borderRadius: '20px', boxShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.1)', padding: '40px', border: '2px solid #facc15', background: 'linear-gradient(135deg, #fefce8 0%, #fff 100%)'}}>
              <h3 style={{fontSize: '26px', fontWeight: '900', marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '12px'}}>
                <TrendingUpIcon />
                Calculadora de Inversión
              </h3>
              <div style={{display: 'flex', flexDirection: 'column', gap: '28px'}}>
                <div>
                  <label style={{display: 'block', color: '#111827', fontWeight: '700', marginBottom: '12px', fontSize: '15px'}}>Monto Inicial</label>
                  <input 
                    type="range" 
                    min="5000" 
                    max="500000" 
                    value={invAmount}
                    step="5000"
                    onChange={(e) => setInvAmount(Number(e.target.value))}
                    style={{width: '100%'}}
                  />
                  <div style={{fontSize: '28px', fontWeight: '900', color: '#ca8a04', marginTop: '12px'}}>
                    ${invAmount.toLocaleString()}
                  </div>
                </div>
                <div>
                  <label style={{display: 'block', color: '#111827', fontWeight: '700', marginBottom: '12px', fontSize: '15px'}}>Plazo (años)</label>
                  <input 
                    type="range" 
                    min="1" 
                    max="10" 
                    value={invTerm}
                    step="1"
                    onChange={(e) => setInvTerm(Number(e.target.value))}
                    style={{width: '100%'}}
                  />
                  <div style={{fontSize: '28px', fontWeight: '900', color: '#ca8a04', marginTop: '12px'}}>
                    {invTerm} años
                  </div>
                </div>
                <div>
                  <label style={{display: 'block', color: '#111827', fontWeight: '700', marginBottom: '12px', fontSize: '15px'}}>Rentabilidad Anual</label>
                  <input 
                    type="range" 
                    min="5" 
                    max="15" 
                    value={invRate}
                    step="0.5"
                    onChange={(e) => setInvRate(Number(e.target.value))}
                    style={{width: '100%'}}
                  />
                  <div style={{fontSize: '28px', fontWeight: '900', color: '#ca8a04', marginTop: '12px'}}>
                    {invRate.toFixed(1)}%
                  </div>
                </div>
                <div style={{backgroundColor: '#000', color: '#fff', padding: '28px', borderRadius: '16px'}}>
                  <div style={{fontSize: '14px', color: '#facc15', marginBottom: '12px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px'}}>Valor Final Estimado</div>
                  <div style={{fontSize: '42px', fontWeight: '900'}}>${Math.round(finalValue).toLocaleString()}</div>
                  <div style={{fontSize: '16px', color: '#4ade80', marginTop: '12px', fontWeight: '700'}}>
                    Ganancia: ${Math.round(profit).toLocaleString()}
                  </div>
                </div>
                <button 
                  className="btn-primary" 
                  onClick={() => handleLeadSubmission('Inversion_Calculadora')} // CONECTADO AL BACKEND
                  style={{color: '#000', padding: '16px 24px', borderRadius: '12px', fontWeight: '700', background: 'linear-gradient(135deg, #fbbf24, #eab308)', border: 'none', width: '100%', cursor: 'pointer', fontSize: '16px'}}
                >
                  Comenzar a Invertir
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonios */}
      <section id="testimonios" style={{padding: '80px 24px', backgroundColor: '#f9fafb'}}>
        <div style={{maxWidth: '80rem', margin: '0 auto'}}>
          <div className="fade-in" style={{textAlign: 'center', marginBottom: '64px'}}>
            <h2 style={{fontSize: '42px', fontWeight: '900', marginBottom: '16px', letterSpacing: '-1px'}}>
              Lo que Dicen Nuestros <span style={{background: 'linear-gradient(135deg, #fbbf24 0%, #eab308 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>Clientes</span>
            </h2>
            <p style={{color: '#4b5563', fontSize: '20px'}}>Miles de personas confían en nosotros</p>
          </div>

          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px'}}>
            {testimonials.map((testimonio, index) => (
              <div key={testimonio.id} className="testimonial-card" style={{backgroundColor: '#fff', borderRadius: '20px', boxShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.1)', padding: '32px', border: '1px solid #f3f4f6'}}>
                <div style={{display: 'flex', alignItems: 'center', marginBottom: '20px', gap: '4px'}}>
                  {[...Array(testimonio.calificacion)].map((_, i) => (
                    <StarIcon key={i} />
                  ))}
                </div>
                <p style={{color: '#4b5563', marginBottom: '28px', fontStyle: 'italic', fontSize: '15px', lineHeight: '1.7'}}>"{testimonio.testimonio}"</p>
                <div style={{display: 'flex', alignItems: 'center'}}>
                  <div style={{width: '56px', height: '56px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#000', fontWeight: '900', fontSize: '22px', background: 'linear-gradient(135deg, #fbbf24, #eab308)', boxShadow: '0 4px 12px rgba(234, 179, 8, 0.3)'}}>
                    {testimonio.nombre_cliente.charAt(0)}
                  </div>
                  <div style={{marginLeft: '16px'}}>
                    <div style={{fontWeight: '800', fontSize: '16px', color: '#111827'}}>{testimonio.nombre_cliente}</div>
                    <div style={{fontSize: '14px', color: '#6b7280', marginTop: '2px'}}>{testimonio.cargo}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section style={{backgroundColor: '#000', color: '#fff', padding: '80px 24px'}}>
        <div style={{maxWidth: '56rem', margin: '0 auto', textAlign: 'center'}}>
          <h2 className="fade-in" style={{fontSize: '42px', fontWeight: '900', marginBottom: '24px', lineHeight: '1.2'}}>
            ¿Listo para Transformar tu <span style={{background: 'linear-gradient(135deg, #fbbf24 0%, #eab308 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>Futuro Financiero?</span>
          </h2>
          <p style={{fontSize: '20px', color: '#d1d5db', marginBottom: '40px', lineHeight: '1.6'}}>Únete a miles de clientes satisfechos que ya alcanzaron sus metas</p>
          <div style={{display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap'}}>
            <button 
              className="btn-primary" 
              onClick={() => alert('¡Redirigiendo a la página de registro para "Crear Cuenta Gratis"!')}
              style={{color: '#000', padding: '18px 36px', borderRadius: '12px', fontWeight: '700', fontSize: '18px', border: 'none', background: 'linear-gradient(135deg, #fbbf24, #eab308)', cursor: 'pointer', boxShadow: '0 8px 20px rgba(234, 179, 8, 0.4)'}}
            >
              Crear Cuenta Gratis
            </button>
            <button 
              className="btn-secondary" 
              onClick={() => handleLeadSubmission('Asesor')} // CONECTADO AL BACKEND
              style={{backgroundColor: '#fff', color: '#000', padding: '18px 36px', borderRadius: '12px', fontWeight: '700', fontSize: '18px', border: 'none', cursor: 'pointer'}}
            >
              Hablar con un Asesor
            </button>
          </div>
        </div>
      </section>

      {/* Por qué elegirnos */}
      <section style={{padding: '80px 24px', backgroundColor: '#fff'}}>
        <div style={{maxWidth: '80rem', margin: '0 auto'}}>
          <div className="fade-in" style={{textAlign: 'center', marginBottom: '64px'}}>
            <h2 style={{fontSize: '42px', fontWeight: '900', letterSpacing: '-1px'}}>
              ¿Por Qué Elegir <span style={{background: 'linear-gradient(135deg, #fbbf24 0%, #eab308 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>Ebacredit?</span>
            </h2>
          </div>

          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '32px'}}>
            {[
              { IconComponent: ZapIcon, title: 'Respuesta Rápida', desc: 'Aprobación en menos de 24 horas' },
              { IconComponent: ShieldIcon, title: '100% Seguro', desc: 'Encriptación bancaria nivel SSL' },
              { IconComponent: HeadphonesIcon, title: 'Soporte 24/7', desc: 'Asesores disponibles siempre' },
              { IconComponent: AwardIcon, title: '15 Años', desc: 'De experiencia en el mercado' }
            ].map((item, idx) => (
              <div key={idx} className="scale-in" style={{textAlign: 'center', padding: '28px', animationDelay: `${idx * 0.1}s`}}>
                <div className="benefit-icon" style={{width: '88px', height: '88px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', background: 'linear-gradient(135deg, #fbbf24, #eab308)', boxShadow: '0 8px 20px rgba(234, 179, 8, 0.3)', color: '#000'}}>
                  <item.IconComponent />
                </div>
                <h3 style={{fontSize: '20px', fontWeight: '800', marginBottom: '12px', color: '#111827'}}>{item.title}</h3>
                <p style={{color: '#6b7280', fontSize: '15px', lineHeight: '1.6'}}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      
      {/* --- 3. Elementos del Efecto de Onda/Ripple (Se renderizan solo al hacer clic) --- */}
      {ripples.map(ripple => (
        <div 
          key={ripple.id} 
          className="water-ripple-effect"
          style={{
            left: `${ripple.x}px`,
            top: `${ripple.y}px`,
          }}
        />
      ))}
      
      {/* --- 4. Elementos del Cursor Personalizado (Debe estar encima del ripple) --- */}
      {/* El Anillo Exterior: Tiene el efecto de arrastre y es de alto contraste */}
      <div 
        className="cursor-ring"
        style={{
          left: `${cursorPos.x}px`,
          top: `${cursorPos.y}px`,
        }}
      />
      {/* El Punto Central: Sigue al cursor de forma inmediata */}
      <div 
        className="cursor-dot"
        style={{
          left: `${cursorPos.x}px`,
          top: `${cursorPos.y}px`,
        }}
      />
      
    </div>
  );
};

export default EbacreditsApp;