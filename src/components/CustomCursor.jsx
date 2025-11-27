import React, { useState, useEffect } from 'react';

const CustomCursor = () => {
    // Estado para la posición del cursor (inicialmente fuera de la pantalla)
    const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
    // Estado para gestionar los efectos de onda (ripples) al hacer clic
    const [ripples, setRipples] = useState([]);
    // Estado para cambiar el estilo del cursor al pasar sobre un elemento interactivo
    const [isHoveringLink, setIsHoveringLink] = useState(false);

    useEffect(() => {
        // Función para actualizar la posición del cursor
        const handleMouseMove = (e) => {
            // Actualiza la posición de los elementos del cursor
            setCursorPos({ x: e.clientX, y: e.clientY });

            // Verifica si está sobre un enlace, botón o elemento interactivo
            const target = e.target;
            const isLink = target.closest('a') || target.closest('button') || target.closest('[data-interactive="true"]');
            setIsHoveringLink(!!isLink);
        };

        // Función para crear un efecto de onda al hacer clic
        const handleRipple = (e) => {
            const newRipple = {
                id: Date.now(),
                x: e.clientX,
                y: e.clientY,
            };
            setRipples(prevRipples => [...prevRipples, newRipple]);

            // Limpia el ripple después de 1 segundo (duración de la animación)
            setTimeout(() => {
                setRipples(prevRipples => prevRipples.filter(r => r.id !== newRipple.id));
            }, 1000);
        };

        // Añade los event listeners globales
        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('click', handleRipple);

        // Limpieza de los event listeners al desmontar el componente
        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('click', handleRipple);
        };
    }, []);

    // CSS para los estilos del cursor, incluyendo las animaciones Keyframes
    const cursorStyles = `
        /* --- Importante: Oculta el cursor del sistema en toda la página --- */
        body {
            cursor: none;
        }

        /* --- Estilo para el Punto Central (sigue el cursor rápido) --- */
        .cursor-dot {
            width: 8px;
            height: 8px;
            background-color: #facc15; /* Amarillo de Ebacredit */
            border-radius: 50%;
            pointer-events: none; /* No debe interferir con los clics */
            position: fixed;
            z-index: 100000;
            transform: translate(-50%, -50%);
            transition: opacity 0.1s ease-out;
            will-change: transform;
        }

        /* --- Estilo para el Anillo Exterior (lento) --- */
        .cursor-ring {
            width: 30px;
            height: 30px;
            border: 2px solid #facc15;
            border-radius: 50%;
            pointer-events: none;
            position: fixed;
            z-index: 100000;
            transform: translate(-50%, -50%);
            transition: 
                width 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), 
                height 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), 
                transform 0.05s linear,
                opacity 0.2s ease-out,
                border-color 0.3s ease-in-out;
            will-change: transform, width, height, border-color;
        }

        /* --- Efecto de Enlace/Interactivo (cambia el tamaño del anillo) --- */
        .cursor-ring.active {
            width: 50px;
            height: 50px;
            border-color: #eab308;
        }

        /* --- Keyframes para el Efecto de Onda (Ripple) --- */
        @keyframes ripple {
            from {
                opacity: 0.8;
                transform: scale(0);
            }
            to {
                opacity: 0;
                transform: scale(3);
            }
        }

        .water-ripple-effect {
            position: fixed;
            width: 60px;
            height: 60px;
            margin-left: -30px;
            margin-top: -30px;
            border-radius: 50%;
            background-color: rgba(250, 204, 21, 0.5); /* Color de Ebacredit con transparencia */
            pointer-events: none;
            z-index: 100000;
            animation: ripple 1s ease-out forwards;
        }
    `;

    return (
        <>
            {/* Insertar estilos globales del cursor */}
            <style>{cursorStyles}</style>

            {/* Elementos del Efecto de Onda/Ripple */}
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

            {/* Elementos del Cursor Personalizado (Anillo) */}
            <div 
                className={`cursor-ring ${isHoveringLink ? 'active' : ''}`}
                style={{
                    left: `${cursorPos.x}px`,
                    top: `${cursorPos.y}px`,
                }}
            />
            {/* Elementos del Cursor Personalizado (Punto) */}
            <div 
                className="cursor-dot"
                style={{
                    left: `${cursorPos.x}px`,
                    top: `${cursorPos.y}px`,
                    // Ocultar el punto si se está sobre un enlace
                    opacity: isHoveringLink ? 0 : 1, 
                }}
            />
        </>
    );
};

export default CustomCursor;