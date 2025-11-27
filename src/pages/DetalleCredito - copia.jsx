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
    FaInfoCircle,
    FaSpinner, // Para el estado de carga
} from 'react-icons/fa';

// =========================================================================
// MAPEO DE ÍCONOS: Convierte el nombre del ícono de la DB al componente de React
// Es crucial que los nombres de los íconos de la DB coincidan con las claves aquí
// =========================================================================
const ICON_MAP = {
    FaMoneyBillWave: FaMoneyBillWave,
    FaHome: FaHome,
    FaCar: FaCar,
    FaBriefcase: FaBriefcase,
    FaClock: FaClock,
    FaShieldAlt: FaShieldAlt,
    FaPercentage: FaPercentage,
    FaCalendarAlt: FaCalendarAlt,
    FaHandHoldingUsd: FaHandHoldingUsd,
    FaUserCheck: FaUserCheck,
    // Puedes añadir más si tu backend los soporta
};

// --------------------------------------------------------------------------

const DetalleCreditoPage = () => {
    
    // --- LÓGICA DE URL Y FETCH ---
    const urlParams = new URLSearchParams(window.location.search);
    const creditId = parseInt(urlParams.get('tipo')) || null;

    const [credit, setCredit] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isVisible, setIsVisible] = useState(false);
    
    // --- ESTADOS DE PESTAÑAS Y CALCULADORA ---
    const [activeTab, setActiveTab] = useState('caracteristicas');
    
    // Valores iniciales de la calculadora (se llenan con datos del fetch)
    const [loanAmount, setLoanAmount] = useState(0); 
    const [loanTerm, setLoanTerm] = useState(0);
    const [loanRate, setLoanRate] = useState(0); // Tasa por defecto
    
    // ----------------------------------------------------------------------
    // FETCH DATA
    // ----------------------------------------------------------------------
    const fetchCreditDetails = async (id) => {
        if (!id) {
             setError("ID de crédito no especificado en la URL (?tipo=ID).");
             setIsLoading(false);
             setIsVisible(true);
             return;
        }

        setIsLoading(true);
        setError(null);
        try {
            const response = await fetch(`http://localhost:8000/api/creditos/${id}`);
            
            if (response.status === 404) {
                throw new Error(`Crédito con ID ${id} no encontrado.`);
            }
            if (!response.ok) {
                const errData = await response.json();
                throw new Error(errData.detail || 'Error desconocido al cargar el crédito.');
            }
            
            const data = await response.json();
            setCredit(data);
            
            // Inicializa la calculadora con los datos del API
            setLoanAmount(data.monto_min);
            setLoanTerm(data.plazo_min);
            setLoanRate(data.tasa_defecto || data.tasa_min); // Usar tasa_defecto o tasa_min
            
        } catch (err) {
            console.error("Error al cargar detalle del crédito:", err);
            setCredit(null);
            setError(err.message);
        } finally {
            setIsLoading(false);
            setIsVisible(true);
        }
    };
    
    useEffect(() => {
        fetchCreditDetails(creditId);
    }, [creditId]); 

    // ----------------------------------------------------------------------
    // CALCULADORA
    // ----------------------------------------------------------------------
    const calculateLoan = () => {
        // Usamos la tasa por defecto (loanRate) que se inicializa al cargar
        if (!loanAmount || !loanTerm || loanRate <= 0) return { payment: 0, total: 0, intereses: 0 };
        
        const rate = (loanRate / 100) / 12; // Tasa mensual
        // Fórmula de pago de amortización (PMT)
        const payment = (loanAmount * rate) / 
                       (1 - Math.pow(1 + rate, -loanTerm));
        
        const total = payment * loanTerm;
        const intereses = total - loanAmount;

        return isNaN(payment) || payment === Infinity ? { payment: 0, total: 0, intereses: 0 } : { payment, total, intereses };
    };

    const { payment, total, intereses } = calculateLoan();


    // ----------------------------------------------------------------------
    // RENDERIZADO CONDICIONAL (Carga y Errores)
    // ----------------------------------------------------------------------

    // Carga
    if (isLoading) {
        return (
            <div style={{minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f9fafb', fontFamily: 'system-ui, -apple-system, sans-serif'}}>
                <h2 style={{color: '#000', fontSize: '24px', display: 'flex', alignItems: 'center', gap: '10px'}}>
                    <FaSpinner style={{color: '#facc15', animation: 'spin 1s linear infinite'}} /> Cargando detalles...
                    <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
                </h2>
            </div>
        );
    }
    
    // Error o 404
    if (error || !credit) {
        return (
            <div style={{minHeight: '100vh', backgroundColor: '#f9fafb', fontFamily: 'system-ui, -apple-system, sans-serif', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '40px'}}>
                <div style={{maxWidth: '600px'}}>
                    <div style={{fontSize: '80px', color: '#dc2626', marginBottom: '20px'}}><FaExclamationTriangle /></div>
                    <h1 style={{fontSize: '48px', fontWeight: '900', color: '#111827', marginBottom: '16px'}}>
                        Crédito No Encontrado
                    </h1>
                    <p style={{fontSize: '20px', color: '#4b5563'}}>
                        {error || `El ID de crédito especificado no existe. ID: ${creditId}`}
                    </p>
                    <a href="/creditos" style={{display: 'inline-block', marginTop: '30px', padding: '12px 24px', backgroundColor: '#facc15', color: '#000', borderRadius: '8px', textDecoration: 'none', fontWeight: '700'}}>
                        Volver al Catálogo
                    </a>
                </div>
            </div>
        );
    }

    // ----------------------------------------------------------------------
    // ASIGNACIÓN DE DATOS DINÁMICOS DEL BACKEND
    // ----------------------------------------------------------------------
    const { 
        nombre, subtitulo, monto_min, monto_max, plazo_min, plazo_max, 
        tasa_min, icon_name, 
        caracteristicas, requisitos, documentos, // Estos vienen del JSON del backend
        tasa_max
    } = credit;

    // Asegura que los arrays existan para evitar errores de mapeo
    const creditFeatures = Array.isArray(caracteristicas) ? caracteristicas : [];
    const creditRequirements = Array.isArray(requisitos) ? requisitos : [];
    const creditDocuments = Array.isArray(documentos) ? documentos : [];

    // Tasa para el CAT (usando un estimado + 2% sobre la mínima como en el ejemplo visual)
    const catRate = (tasa_min + 2).toFixed(1);

    const IconComponent = ICON_MAP[icon_name] || FaMoneyBillWave; 

    // Datos estáticos/complementarios para las pestañas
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

    const costos = [
        { concepto: 'Comisión por apertura', monto: loanAmount > 100000 ? '2% del monto' : 'Sin costo' },
        { concepto: 'Anualidad', monto: 'Sin costo' },
        { concepto: 'Seguro de vida (opcional)', monto: '0.05% mensual' },
        { concepto: 'Seguro de desempleo (opcional)', monto: '0.03% mensual' },
        { concepto: 'Pago anticipado', monto: 'Sin penalización' },
        { concepto: 'Reestructuración', monto: '$500 + IVA' }
    ];

    
    // ----------------------------------------------------------------------
    // RENDERIZADO PRINCIPAL
    // ----------------------------------------------------------------------
    return (
        <div style={{minHeight: '100vh', backgroundColor: '#f9fafb', fontFamily: 'system-ui, -apple-system, sans-serif'}}>
            <style>{`
                @keyframes fadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
                @keyframes slideInLeft { from { opacity: 0; transform: translateX(-30px); } to { opacity: 1; transform: translateX(0); } }
                .animate-fadeInUp { animation: fadeInUp 0.8s ease-out; }
                .animate-slideInLeft { animation: slideInLeft 0.8s ease-out; }

                .feature-card { transition: all 0.3s ease; position: relative; overflow: hidden; }
                .feature-card::before { content: ''; position: absolute; top: 0; left: -100%; width: 100%; height: 100%; background: linear-gradient(90deg, transparent, rgba(234, 179, 8, 0.1), transparent); transition: left 0.5s ease; }
                .feature-card:hover::before { left: 100%; }
                .feature-card:hover { transform: translateY(-8px); box-shadow: 0 20px 40px -10px rgba(0, 0, 0, 0.15); }

                .tab-button { transition: all 0.3s ease; position: relative; }
                .tab-button.active::after { content: ''; position: absolute; bottom: -2px; left: 0; right: 0; height: 3px; background: linear-gradient(90deg, #facc15, #eab308); border-radius: 3px 3px 0 0; }

                .slider-input { -webkit-appearance: none; appearance: none; width: 100%; height: 10px; border-radius: 5px; background: linear-gradient(to right, #eab308 0%, #eab308 50%, #e5e7eb 50%, #e5e7eb 100%); outline: none; }
                .slider-input::-webkit-slider-thumb { -webkit-appearance: none; appearance: none; width: 24px; height: 24px; border-radius: 50%; background: linear-gradient(135deg, #facc15, #eab308); cursor: pointer; box-shadow: 0 4px 12px rgba(234, 179, 8, 0.4); transition: all 0.2s ease; }
                .slider-input::-webkit-slider-thumb:hover { transform: scale(1.2); box-shadow: 0 6px 16px rgba(234, 179, 8, 0.6); }

                .btn-primary { transition: all 0.3s ease; position: relative; overflow: hidden; }
                .btn-primary:hover { transform: translateY(-3px); box-shadow: 0 15px 35px -5px rgba(234, 179, 8, 0.5); }
                .alert-box { animation: fadeInUp 0.5s ease-out; }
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
                                    <IconComponent />
                                </div>
                                <span style={{color: '#facc15', fontSize: '14px', fontWeight: '600'}}>{subtitulo}</span>
                            </div>
                            
                            <h1 style={{fontSize: '48px', fontWeight: 'bold', marginBottom: '20px', lineHeight: '1.2'}}>
                                {nombre}
                            </h1>
                            
                            <p style={{fontSize: '20px', color: '#d1d5db', maxWidth: '48rem', marginBottom: '32px', lineHeight: '1.6'}}>
                                Obtén el financiamiento que necesitas con las mejores condiciones del mercado. Proceso 100% digital y aprobación inmediata.
                            </p>

                            <div style={{display: 'flex', gap: '24px', flexWrap: 'wrap'}}>
                                <div style={{textAlign: 'center'}}>
                                    <p style={{fontSize: '14px', color: '#9ca3af', marginBottom: '4px'}}>Tasa desde</p>
                                    <p style={{fontSize: '32px', fontWeight: 'bold', color: '#facc15'}}>{tasa_min.toFixed(1)}%</p>
                                </div>
                                <div style={{height: '60px', width: '1px', backgroundColor: 'rgba(255, 255, 255, 0.2)'}}></div>
                                <div style={{textAlign: 'center'}}>
                                    <p style={{fontSize: '14px', color: '#9ca3af', marginBottom: '4px'}}>Hasta</p>
                                    <p style={{fontSize: '32px', fontWeight: 'bold', color: '#facc15'}}>${(monto_max/1000).toLocaleString()}K</p>
                                </div>
                                <div style={{height: '60px', width: '1px', backgroundColor: 'rgba(255, 255, 255, 0.2)'}}></div>
                                <div style={{textAlign: 'center'}}>
                                    <p style={{fontSize: '14px', color: '#9ca3af', marginBottom: '4px'}}>Plazo hasta</p>
                                    <p style={{fontSize: '32px', fontWeight: 'bold', color: '#facc15'}}>{plazo_max}m</p>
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
                    
                    {/* Tab: Características (Usa datos dinámicos) */}
                    {activeTab === 'caracteristicas' && (
                        <div>
                            <h2 style={{fontSize: '36px', fontWeight: 'bold', marginBottom: '16px', textAlign: 'center'}}>
                                Características del <span style={{color: '#eab308'}}>{nombre}</span>
                            </h2>
                            <p style={{color: '#6b7280', fontSize: '18px', textAlign: 'center', marginBottom: '48px'}}>
                                Todo lo que necesitas saber sobre este producto financiero
                            </p>

                            <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px', marginBottom: '64px'}}>
                                {/* Mapeo de características cargadas desde el backend */}
                                {creditFeatures.map((car, idx) => {
                                    const FeatureIcon = ICON_MAP[car.icon] || FaInfoCircle; // Mapea el ícono dinámicamente
                                    return (
                                        <div key={idx} className="feature-card" style={{backgroundColor: '#fff', borderRadius: '16px', padding: '32px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', border: '2px solid #f3f4f6'}}>
                                            <div style={{width: '56px', height: '56px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #facc15, #eab308)', marginBottom: '20px', fontSize: '24px', color: '#000'}}>
                                                <FeatureIcon />
                                            </div>
                                            <h3 style={{fontSize: '20px', fontWeight: 'bold', marginBottom: '12px', color: '#111827'}}>{car.label}</h3>
                                            <p style={{color: '#6b7280', lineHeight: '1.6', fontSize: '15px'}}>{car.text}</p>
                                        </div>
                                    )
                                })}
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

                    {/* Tab: Calculadora (Usa datos dinámicos) */}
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
                                            min={monto_min}
                                            max={monto_max}
                                            value={loanAmount}
                                            step={monto_max > 500000 ? 10000 : 5000}
                                            onChange={(e) => setLoanAmount(Number(e.target.value))}
                                            className="slider-input"
                                            style={{width: '100%', marginBottom: '12px'}}
                                        />
                                        <div style={{fontSize: '42px', fontWeight: 'bold', color: '#ca8a04', textAlign: 'center'}}>
                                            ${loanAmount.toLocaleString()}
                                        </div>
                                        <div style={{display: 'flex', justifyContent: 'space-between', marginTop: '8px', fontSize: '13px', color: '#9ca3af'}}>
                                            <span>${monto_min.toLocaleString()}</span>
                                            <span>${monto_max.toLocaleString()}</span>
                                        </div>
                                    </div>

                                    <div>
                                        <label style={{display: 'block', color: '#1f2937', fontWeight: '700', marginBottom: '12px', fontSize: '16px'}}>
                                            Plazo (meses)
                                        </label>
                                        <input 
                                            type="range" 
                                            min={plazo_min}
                                            max={plazo_max}
                                            value={loanTerm}
                                            step={plazo_max > 100 ? 12 : 6}
                                            onChange={(e) => setLoanTerm(Number(e.target.value))}
                                            className="slider-input"
                                            style={{width: '100%', marginBottom: '12px'}}
                                        />
                                        <div style={{fontSize: '42px', fontWeight: 'bold', color: '#ca8a04', textAlign: 'center'}}>
                                            {loanTerm} meses
                                        </div>
                                        <div style={{display: 'flex', justifyContent: 'space-between', marginTop: '8px', fontSize: '13px', color: '#9ca3af'}}>
                                            <span>{plazo_min} meses</span>
                                            <span>{plazo_max} meses</span>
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
                                                Este cálculo es aproximado. La tasa final será determinada según tu perfil crediticio. Tasa utilizada: {loanRate.toFixed(1)}% anual.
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

                    {/* Tab: Requisitos (Usa datos dinámicos) */}
                    {activeTab === 'requisitos' && (
                        <div>
                            <h2 style={{fontSize: '36px', fontWeight: 'bold', marginBottom: '16px', textAlign: 'center'}}>
                                Requisitos y <span style={{color: '#eab308'}}>Documentación</span>
                            </h2>
                            <p style={{color: '#6b7280', fontSize: '18px', textAlign: 'center', marginBottom: '48px'}}>
                                Prepara estos documentos para agilizar tu solicitud
                            </p>

                            <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '32px'}}>
                                <div style={{backgroundColor: '#fff', borderRadius: '20px', padding: '40px', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)', border: '2px solid #f3f4f6'}}>
                                    <div style={{display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '28px'}}>
                                        <div style={{width: '56px', height: '56px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #facc15, #eab308)'}}>
                                            <FaFileAlt style={{fontSize: '24px', color: '#000'}} />
                                        </div>
                                        <h3 style={{fontSize: '22px', fontWeight: 'bold', color: '#111827'}}>Documentos y Requisitos Generales</h3>
                                    </div>
                                    <ul style={{display: 'flex', flexDirection: 'column', gap: '16px'}}>
                                        {/* Mapeo de requisitos cargados desde el backend */}
                                        {creditRequirements.map((req, idx) => (
                                            <li key={idx} style={{display: 'flex', alignItems: 'flex-start', gap: '12px'}}>
                                                <FaCheckCircle style={{color: '#16a34a', fontSize: '18px', flexShrink: 0, marginTop: '3px'}} />
                                                <span style={{color: '#4b5563', fontSize: '15px', lineHeight: '1.6'}}>{req}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {creditDocuments.length > 0 && (
                                    <div style={{backgroundColor: '#fff', borderRadius: '20px', padding: '40px', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)', border: '2px solid #f3f4f6'}}>
                                        <div style={{display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '28px'}}>
                                            <div style={{width: '56px', height: '56px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #facc15, #eab308)'}}>
                                                <FaChartLine style={{fontSize: '24px', color: '#000'}} />
                                            </div>
                                            <h3 style={{fontSize: '22px', fontWeight: 'bold', color: '#111827'}}>Documentos Adicionales ({nombre})</h3>
                                        </div>
                                        <ul style={{display: 'flex', flexDirection: 'column', gap: '16px'}}>
                                            {/* Mapeo de documentos adicionales cargados desde el backend */}
                                            {creditDocuments.map((doc, idx) => (
                                                <li key={idx} style={{display: 'flex', alignItems: 'flex-start', gap: '12px'}}>
                                                    <FaCheckCircle style={{color: '#16a34a', fontSize: '18px', flexShrink: 0, marginTop: '3px'}} />
                                                    <span style={{color: '#4b5563', fontSize: '15px', lineHeight: '1.6'}}>{doc}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </div>

                            <div className="alert-box" style={{backgroundColor: '#dbeafe', border: '1px solid #93c5fd', borderRadius: '16px', padding: '24px', display: 'flex', gap: '16px', maxWidth: '56rem', margin: '32px auto 0'}}>
                                <FaExclamationTriangle style={{color: '#1e40af', fontSize: '24px', flexShrink: 0, marginTop: '2px'}} />
                                <div>
                                    <p style={{color: '#1e3a8a', fontSize: '16px', fontWeight: '700', marginBottom: '8px'}}>Importante</p>
                                    <p style={{color: '#1e3a8a', fontSize: '14px', lineHeight: '1.6'}}>
                                        Todos los documentos deben ser legibles y vigentes. Una vez que inicies tu solicitud, podrás subir los documentos de forma digital.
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
                                        El CAT (Costo Anual Total) promedio para este producto es de <strong>{catRate}%</strong> sin IVA. El CAT real será calculado según las condiciones específicas de tu crédito.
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
                            <span>Iniciar Proceso Ahora</span>
                            <FaArrowRight />
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default DetalleCreditoPage;