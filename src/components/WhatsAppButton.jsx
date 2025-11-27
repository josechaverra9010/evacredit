// fileName: WhatsAppButton.jsx
import React from 'react';

// --- Icono de WhatsApp ---
const WhatsAppIcon = () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M12.0006 2.00003C6.47761 2.00003 2.00061 6.47703 2.00061 12.0001C2.00061 14.1801 2.69461 16.2201 3.92161 17.8821L2.34861 22.1521L6.72661 20.6691C8.32461 21.6661 10.1196 22.1891 12.0006 22.1891C17.5236 22.1891 22.0006 17.7121 22.0006 12.0001C22.0006 6.47703 17.5236 2.00003 12.0006 2.00003ZM12.0006 20.5921C10.2796 20.5921 8.61861 20.1041 7.18561 19.2271L6.87961 19.0431L3.59361 20.1581L4.74761 17.0701L4.53461 16.7901C3.39461 15.2411 2.79761 13.6701 2.79761 12.0001C2.79761 6.91803 6.91861 2.79703 12.0006 2.79703C17.0816 2.79703 21.1996 6.91803 21.1996 12.0001C21.1996 17.0811 17.0816 21.1991 12.0006 21.1991C12.0006 21.1991 12.0006 21.1991 12.0006 21.1991Z" fill="#fff"/>
        <path d="M16.9174 15.1189C16.8524 14.9949 16.6324 14.8819 16.3264 14.7379C16.0204 14.5879 14.5504 13.8649 14.2604 13.7669C13.9704 13.6749 13.7614 13.6279 13.5524 13.9459C13.3434 14.2639 12.6844 15.0689 12.4844 15.3059C12.2844 15.5429 12.0864 15.5659 11.7774 15.4059C11.4684 15.2449 10.4604 14.9099 9.27843 13.8839C8.34943 13.0649 7.73443 12.0129 7.54443 11.6849C7.35443 11.3579 7.41043 11.2009 7.58943 11.0379C7.74043 10.8879 7.93043 10.6139 8.11043 10.3709C8.28943 10.1279 8.35843 10.0099 8.46243 9.79289C8.56643 9.57589 8.51343 9.47989 8.43843 9.32289C8.36343 9.16589 7.73043 7.60489 7.46943 6.95889C7.21843 6.33589 6.95843 6.42589 6.77843 6.42589C6.61143 6.42589 6.41743 6.42589 6.22343 6.42589C6.03043 6.42589 5.71943 6.49589 5.43743 6.81289C5.15543 7.13089 4.39843 7.84689 4.39843 9.35189C4.39843 10.8569 5.49843 12.3029 5.65143 12.4959C5.80443 12.6889 7.80143 15.8209 10.8654 17.0549C13.5674 18.1569 13.8114 18.0619 14.4754 17.9909C15.0884 17.9259 16.3664 17.2659 16.6184 16.5169C16.8644 15.7609 16.8644 15.1189 16.8644 15.1189H16.9174Z" fill="#fff"/>
    </svg>
);

// --- Componente Botón de WhatsApp Flotante Mejorado ---
const WhatsAppButton = ({ phoneNumber, message }) => {
    const link = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    const buttonStyles = `
        @keyframes pulse-whatsapp {
            0% { 
                transform: scale(1); 
                box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.7); 
            }
            50% { 
                transform: scale(1.08); 
                box-shadow: 0 0 0 20px rgba(37, 211, 102, 0); 
            }
            100% { 
                transform: scale(1); 
                box-shadow: 0 0 0 0 rgba(37, 211, 102, 0); 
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

        .whatsapp-button {
            animation: pulse-whatsapp 2.5s infinite ease-in-out;
        }

        .whatsapp-button:hover {
            animation: none;
            transform: scale(1.15) rotate(5deg);
            box-shadow: 0 12px 35px rgba(37, 211, 102, 1) !important;
        }

        .whatsapp-button:active {
            transform: scale(1.05) rotate(0deg);
            transition: transform 0.1s ease;
        }

        .whatsapp-icon-wrapper {
            animation: float 3s ease-in-out infinite;
        }

        .whatsapp-button:hover .whatsapp-icon-wrapper {
            animation: none;
        }

        /* Efecto de brillo */
        .whatsapp-button::before {
            content: '';
            position: absolute;
            top: -50%;
            left: -50%;
            width: 200%;
            height: 200%;
            background: linear-gradient(
                45deg,
                transparent,
                rgba(255, 255, 255, 0.3),
                transparent
            );
            transform: rotate(45deg);
            animation: shine 3s infinite;
        }

        @keyframes shine {
            0% {
                transform: translateX(-100%) translateY(-100%) rotate(45deg);
            }
            100% {
                transform: translateX(100%) translateY(100%) rotate(45deg);
            }
        }

        /* Tooltip mejorado */
        .whatsapp-tooltip {
            position: absolute;
            right: 75px;
            top: 50%;
            transform: translateY(-50%) translateX(10px);
            background: linear-gradient(135deg, #25D366 0%, #128C7E 100%);
            color: white;
            padding: 12px 20px;
            border-radius: 12px;
            white-space: nowrap;
            font-size: 14px;
            font-weight: 600;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
            opacity: 0;
            pointer-events: none;
            transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
            box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
            z-index: 99998;
        }

        .whatsapp-tooltip::after {
            content: '';
            position: absolute;
            right: -8px;
            top: 50%;
            transform: translateY(-50%);
            width: 0;
            height: 0;
            border-left: 8px solid #128C7E;
            border-top: 8px solid transparent;
            border-bottom: 8px solid transparent;
        }

        .whatsapp-button:hover .whatsapp-tooltip {
            opacity: 1;
            transform: translateY(-50%) translateX(0);
        }

        /* Responsivo */
        @media (max-width: 768px) {
            .whatsapp-button {
                width: 55px;
                height: 55px;
                bottom: 20px;
                right: 20px;
            }
            .whatsapp-tooltip {
                display: none;
            }
        }
    `;

    return (
        <>
            <style>{buttonStyles}</style>
            <a 
                href={link} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="whatsapp-button"
                aria-label="Contactar por WhatsApp"
                style={{
                    position: 'fixed',
                    bottom: '30px',
                    right: '30px',
                    width: '65px',
                    height: '65px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 10px 30px rgba(37, 211, 102, 0.5), 0 0 0 4px rgba(37, 211, 102, 0.2)',
                    zIndex: 99999,
                    cursor: 'pointer',
                    transition: 'all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
                    border: '3px solid rgba(255, 255, 255, 0.3)',
                    backdropFilter: 'blur(10px)',
                    overflow: 'hidden',
                }}
            >
                <div className="whatsapp-icon-wrapper">
                    <WhatsAppIcon />
                </div>
                <span className="whatsapp-tooltip">
                    ¡Chatea con nosotros!
                </span>
            </a>
        </>
    );
};

export default WhatsAppButton;