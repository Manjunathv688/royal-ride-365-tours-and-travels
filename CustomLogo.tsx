/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark' | 'goldOnly';
  iconOnly?: boolean;
  layout?: 'horizontal' | 'stacked';
}

export default function CustomLogo({ 
  className = "h-12", 
  variant = 'dark', 
  iconOnly = false,
  layout = 'horizontal'
}: LogoProps) {
  // Brand color guidelines
  const primaryGold = "#D49A17"; // Royal warm gold
  const secondaryNavy = "#001F5B"; // Classic royal navy deep tone
  const white = "#FFFFFF";

  // Bind colors dynamically according to the variant (light background vs dark background)
  const navyColor = variant === 'light' ? white : secondaryNavy;
  const goldColor = primaryGold;
  const textColor = variant === 'light' ? white : secondaryNavy;
  const sloganColor = variant === 'light' ? 'rgba(255, 255, 255, 0.8)' : '#001F5B';
  
  // Choose the background-matching swoosh color to simulate transparent knockouts
  const swooshColor = variant === 'light' ? '#001030' : '#FFFFFF'; 

  // Clean vectorized reproduction of the newly uploaded "Royal Ride 365" Logo
  const renderIcon = (dimensions: string = "h-full w-auto") => (
    <svg
      viewBox="0 0 500 400"
      className={`${dimensions} shrink-0 select-none`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Dynamic Group for custom color scaling */}
      <g id="brand-logo-r-airplane">
        {/* 1. The stylized letter R - Left vertical stroke and the upper round loop */}
        {/* Uses evenodd fill rule for transparent inner hole support */}
        <path
          d="M170 80 H255 C305 80, 325 105, 325 145 C325 185, 295 210, 245 215 L230 215 V310 H170 V80 Z 
             M230 115 H224 V175 H235 C265 175, 275 168, 275 148 C275 125, 260 115, 230 115 Z"
          fill={navyColor}
          fillRule="evenodd"
        />

        {/* 2. The Golden lower diagonal Leg of the "R" */}
        <path
          d="M230 215 L320 310 H255 L190 232 L230 215 Z"
          fill={goldColor}
        />

        {/* 3. The elegant sweeping cutout curve dividing the R stem & leg */}
        <path
          d="M140 280 C210 215, 290 178, 355 142"
          stroke={swooshColor}
          strokeWidth="16"
          strokeLinecap="round"
          fill="none"
        />

        {/* Secondary backing sweep to emphasize speed and air travel */}
        <path
          d="M140 280 C210 215, 290 178, 355 142"
          stroke={navyColor}
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
          opacity="0.3"
        />

        {/* 4. Elegant golden airplane silhouette surging aloft at the tip of the swoosh */}
        <g transform="translate(345, 115) rotate(-10)">
          <path
            d="M30 0 L38 18 L70 23 L38 29 L34 47 L25 47 L27 30 L4 26 L0 18 L12 20 L30 15 Z"
            fill={goldColor}
            stroke={goldColor}
            strokeWidth="0.5"
            strokeLinejoin="round"
          />
          {/* Subtle trail dashes */}
          <line x1="-5" y1="20" x2="-25" y2="21" stroke={goldColor} strokeWidth="2" strokeDasharray="3 3" opacity="0.5" />
        </g>
      </g>
    </svg>
  );

  // Layout presentation switcher
  if (iconOnly) {
    return (
      <div className={`flex items-center justify-center ${className}`} id="royal-ride-logo-only">
        {renderIcon()}
      </div>
    );
  }

  if (layout === 'stacked') {
    return (
      <div className={`flex flex-col items-center text-center p-4 ${className}`} id="royal-ride-logo-stacked">
        {/* Main Brand Seal */}
        <div className="h-40 w-40 md:h-48 md:w-48 mb-2">
          {renderIcon()}
        </div>

        {/* Wordmark Typography */}
        <div className="flex flex-col items-center leading-none">
          <div className="flex items-center text-2xl md:text-3xl font-black font-serif tracking-tight select-none">
            <span style={{ color: navyColor }}>ROYAL</span>
            <span style={{ color: goldColor }} className="ml-2.5">RIDE</span>
          </div>

          {/* centered '365' nestled between gold wings */}
          <div className="flex items-center justify-center gap-3 my-2 shadow-sm rounded-lg px-2 py-0.5">
            <div className="h-[1.5px] w-10 bg-gradient-to-r from-transparent to-[#D49A17]" />
            <span 
              className="text-base md:text-lg font-black tracking-widest font-sans"
              style={{ color: navyColor }}
            >
              365
            </span>
            <div className="h-[1.5px] w-10 bg-gradient-to-l from-transparent to-[#D49A17]" />
          </div>

          {/* Subtitle Slogan */}
          <span 
            className="text-[9.5px] md:text-[10.5px] font-black tracking-[0.24em] uppercase font-sans whitespace-nowrap text-center mt-1"
            style={{ color: sloganColor }}
          >
            TOURS & TRAVELS
          </span>
          <span
            className="text-[6.5px] tracking-[0.16em] uppercase text-slate-400 font-bold mt-1.5"
          >
            Journey with Trust, Travel with Comfort
          </span>
        </div>
      </div>
    );
  }

  // Classic Horizontal Logo optimized for dynamic navbars, subheaders, and footers
  return (
    <div className={`flex items-center gap-2 cursor-pointer ${className}`} id="royal-ride-logo-horizontal">
      {/* Vector brand mark */}
      <div className="h-full aspect-square shrink-0">
        {renderIcon()}
      </div>

      {/* Brand Label Typography & Slogan */}
      <div className="flex flex-col justify-center leading-none">
        <div className="flex items-baseline select-none">
          <span 
            className="text-md md:text-lg font-extrabold tracking-tight"
            style={{ color: navyColor }}
          >
            ROYAL
          </span>
          <span 
            className="text-md md:text-lg font-extrabold tracking-tight text-amber-500 ml-1.5"
          >
            RIDE
          </span>
          <span 
            className="text-sm md:text-md font-black font-sans ml-2"
            style={{ color: navyColor }}
          >
            365
          </span>
        </div>
        
        {/* Dynamic subtext */}
        <span 
          className="text-[6.5px] md:text-[7.5px] font-black tracking-[0.18em] uppercase font-sans mt-1"
          style={{ color: sloganColor }}
        >
          TOURS & TRAVELS
        </span>
      </div>
    </div>
  );
}
