import React from 'react';

export const GirlfriendIllustration: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 200 200"
    xmlns="http://www.w3.org/2000/svg"
    preserveAspectRatio="xMidYMid slice"
  >
    <defs>
      <linearGradient id="g-bg" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#be185d' }} />
        <stop offset="100%" style={{ stopColor: '#f9a8d4' }} />
      </linearGradient>
    </defs>
    {/* Background */}
    <rect width="200" height="200" fill="url(#g-bg)" />

    {/* Bed */}
    <rect x="10" y="120" width="180" height="70" fill="#831843" />
    <rect x="10" y="110" width="180" height="15" fill="#9d174d" />
    
    {/* Pillow */}
    <rect x="20" y="95" width="50" height="30" fill="#fce7f3" rx="5" />

    {/* Character */}
    <g transform="translate(90, 115)">
      {/* Body lying down */}
      <path d="M 0 0 C 20 -15, 60 -15, 80 0" stroke="#4a044e" strokeWidth="8" fill="none" strokeLinecap="round" />
      {/* Head */}
      <circle cx="-10" cy="-5" r="12" fill="#fbcfe8" />
      <path d="M -15 -2 Q -10 5 -5 -2" stroke="#4a044e" strokeWidth="1.5" fill="none" />
      {/* Arm with phone */}
      <path d="M 10 0 C 5 -15, -20 -25, -25 -20" stroke="#4a044e" strokeWidth="6" fill="none" strokeLinecap="round" />
      <rect x="-35" y="-28" width="12" height="8" fill="#1f2937" rx="2" />
    </g>

    {/* Window */}
    <rect x="130" y="30" width="50" height="50" fill="#1e293b" />
    <rect x="130" y="30" width="50" height="50" fill="#f0abfc" opacity="0.3"/>
    <line x1="155" y1="30" x2="155" y2="80" stroke="#1e293b" strokeWidth="2" />
    <line x1="130" y1="55" x2="180" y2="55" stroke="#1e293b" strokeWidth="2" />
  </svg>
);


export const BoyfriendIllustration: React.FC<{ className?: string; gameState: 'calling' | 'rageQuit' | 'beceTakesOver' }> = ({ className, gameState }) => (
  <svg
    className={className}
    viewBox="0 0 200 200"
    xmlns="http://www.w3.org/2000/svg"
    preserveAspectRatio="xMidYMid slice"
  >
    <defs>
        <linearGradient id="b-bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{stopColor: '#1e1b4b'}} />
            <stop offset="100%" style={{stopColor: '#312e81'}} />
        </linearGradient>
    </defs>
    {/* Background */}
    <rect width="200" height="200" fill="url(#b-bg)" />

    {/* Bar lights */}
    <circle cx="30" cy="40" r="15" fill="#a21caf" opacity="0.5" />
    <circle cx="170" cy="60" r="20" fill="#1d4ed8" opacity="0.5" />
    <circle cx="100" cy="20" r="10" fill="#be123c" opacity="0.5" />

    {/* Bar counter */}
    <rect x="0" y="150" width="200" height="50" fill="#18181b" />
    <rect x="0" y="145" width="200" height="5" fill="#3f3f46" />
    
    {/* Other people silhouettes */}
    <g opacity="0.4">
        <circle cx="40" cy="125" r="10" fill="#0c4a6e"/>
        <rect x="30" y="135" width="20" height="30" fill="#0c4a6e" />
    </g>
    
    {/* Flaquito and Garota Group */}
    <g id="party-couple" opacity={gameState === 'beceTakesOver' ? 0 : 1}>
       {gameState === 'rageQuit' && (
            <animateTransform attributeName="transform" type="translate" from="0 0" to="250 0" dur="2s" begin="1s" fill="freeze" />
       )}
       {gameState !== 'beceTakesOver' && gameState !== 'rageQuit' && (
            <animateTransform attributeName="transform" type="translate" from="250 0" to="0 0" dur="1s" fill="freeze" />
       )}
        {/* Girl character */}
        <g transform="translate(150, 110)">
            <animateTransform 
                attributeName="transform"
                type="rotate"
                values="0 0 0; 3 0 0; -3 0 0; 0 0 0"
                dur="3.5s"
                repeatCount="indefinite"
                additive="sum"
            />
            {/* Body (Miniskirt) */}
            <path d="M -12 12 L 0 35 L 12 12 Z" fill="#db2777" />
            <path d="M -10 12 Q 0 18, 10 12" fill="#f472b6" stroke="#db2777" strokeWidth="2" />

            {/* Head */}
            <circle cx="0" cy="0" r="12" fill="#f9a8d4" />
            {/* Long Hair */}
            <path d="M -10 -8 C -20 0, -20 20, -5 20" stroke="#9d174d" fill="none" strokeWidth="5" strokeLinecap="round" />
            <path d="M 10 -8 C 20 0, 20 20, 5 20" stroke="#9d174d" fill="none" strokeWidth="5" strokeLinecap="round" />
            
            {/* Cat Eyes with Lashes */}
            <path d="M -6 -2 Q -4 0 -2 -2" stroke="black" strokeWidth="1" fill="none" />
            <path d="M 2 -2 Q 4 0 6 -2" stroke="black" strokeWidth="1" fill="none" />
            <path d="M -7 -3 L -5 -5 L -3 -3" stroke="black" strokeWidth="0.8" fill="none" strokeLinecap="round"/>
            <path d="M 1 -3 L 3 -5 L 5 -3" stroke="black" strokeWidth="0.8" fill="none" strokeLinecap="round"/>
        </g>

        {/* Main Character */}
        <g transform="translate(100, 100)">
            <animateTransform 
                attributeName="transform"
                type="rotate"
                values="0 0 0; -2 0 0; 2 0 0; 0 0 0"
                dur="4s"
                repeatCount="indefinite"
                additive="sum"
            />
            {/* Head */}
            <circle cx="0" cy="0" r="15" fill="#facc15" />
            <path d="M -5 5 Q 0 10 5 5" stroke="#000" strokeWidth="1.5" fill="none" />
            
            {/* Body */}
            <rect x="-20" y="15" width="40" height="50" fill="#f1f5f9" />
            {/* Velez Shirt 'V' */}
            <path d="M 0 18 L -15 55 L 0 55 L 15 55 Z" fill="#1e40af" />

            {/* Arm with beer */}
            <g>
                <animateTransform 
                    attributeName="transform"
                    type="rotate"
                    values="0 20 15; -15 20 15; 0 20 15"
                    dur="5s"
                    begin="1s"
                    repeatCount="indefinite"
                />
                <rect x="20" y="15" width="10" height="35" fill="#f1f5f9" />
                <rect x="25" y="30" width="15" height="20" fill="#f59e0b" />
                <rect x="25" y="25" width="15" height="5" fill="#fafafa" />
            </g>
        </g>
    </g>

    {/* Bece Character - Hidden by default */}
    <g id="bece" transform="translate(100, 100)" opacity="0">
        {(gameState === 'rageQuit' || gameState === 'beceTakesOver') && (
            <animate attributeName="opacity" from="0" to="1" dur="1s" begin={gameState === 'rageQuit' ? '3s' : '0s'} fill="freeze" />
        )}
         {gameState === 'calling' && (
            <animate attributeName="opacity" from="1" to="0" dur="0.5s" fill="freeze" />
        )}
         {/* Head */}
        <circle cx="0" cy="0" r="15" fill="#fca5a5" />
        <path d="M -8 8 C -5 12, 5 12, 8 8" stroke="#000" strokeWidth="1" fill="none" /> {/* Goatee */}
        <path d="M -5 2 Q 0 4, 5 2" stroke="#000" strokeWidth="1.5" fill="none" /> {/* Mouth */}
        
        {/* Body - Boca Juniors Shirt */}
        <rect x="-20" y="15" width="40" height="50" fill="#003366" />
        <rect x="-20" y="28" width="40" height="18" fill="#FFCC00" />
        {/* Cap */}
        <path d="M -12 -12 Q 0 -18 12 -12 L 15 -12 L 15 -8 L -15 -8 L -15 -12 Z" fill="#14532d" />
    </g>

    {/* Flaquito's parting shot bubble */}
    {gameState === 'rageQuit' && (
      <g transform="translate(50, 80)" opacity="0">
        <animate attributeName="opacity" from="0" to="1" dur="0.5s" begin="0.2s" fill="freeze" />
        <animate attributeName="opacity" from="1" to="0" dur="0.5s" begin="3s" fill="freeze" />
        <path d="M 0 15 Q 0 0 15 0 H 85 Q 100 0 100 15 V 25 Q 100 40 85 40 H 15 Q 0 40 0 25 V 15 Z" fill="#f1f5f9" stroke="#1e2937" />
        <path d="M 80 40 L 90 45 L 70 42 Z" fill="#f1f5f9" stroke="#1e2937" />
        <text x="50" y="25" fontFamily="sans-serif" fontSize="7" fill="black" textAnchor="middle">¡Tomá, hacete cargo vos!</text>
      </g>
    )}

  </svg>
);