import React from 'react';
import apogeuLogoLight from '../assets/images/apogeu-logo-light.png';
import apogeuLogoNavy from '../assets/images/apogeu-logo-navy.png';

export interface AugeLogoProps {
  variant?: 'markOnly' | 'inline' | 'stacked';
  size?: number;
  glow?: boolean;
  tone?: 'light' | 'dark';
  className?: string;
}

export const AugeLogo: React.FC<AugeLogoProps> = ({
  variant = 'inline',
  size = 32,
  glow = false,
  tone = 'light',
  className = '',
}) => {
  const logoSrc = tone === 'light' ? apogeuLogoLight : apogeuLogoNavy;

  const mark = (
    <img
      src={logoSrc}
      alt="Apogeu — Auge Soluções Digitais"
      width={size}
      height={size}
      className="object-contain select-none"
      style={{
        width: size,
        height: size,
        ...(glow
          ? {
              filter:
                'drop-shadow(0 0 18px rgba(92, 225, 230, 0.48)) drop-shadow(0 12px 32px rgba(27, 79, 216, 0.48))',
            }
          : {}),
      }}
    />
  );

  if (variant === 'markOnly') {
    return <span className={`inline-flex items-center justify-center ${className}`}>{mark}</span>;
  }

  const primaryText = tone === 'light' ? 'text-[#F7F6F2]' : 'text-[#1A2421]';
  const secondaryText = tone === 'light' ? 'text-[#A9B8DC]' : 'text-[#52605B]';

  if (variant === 'stacked') {
    return (
      <div className={`flex flex-col items-center text-center ${className}`}>
        <div className="mb-5">{mark}</div>
        <div className={`font-sans text-[28px] font-bold tracking-[0.14em] uppercase ${primaryText}`}>
          AUGE SOLUÇÕES DIGITAIS
        </div>
        <div className={`mt-2 font-mono text-[17px] tracking-wide ${secondaryText}`}>
          @augesolucoesdigitais
        </div>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      {mark}
      <div className="flex flex-col leading-none">
        <span className={`font-sans text-xs font-bold tracking-[0.14em] uppercase ${primaryText}`}>
          Auge Soluções Digitais
        </span>
        <span className={`font-mono text-[10px] tracking-wider ${secondaryText}`}>
          @augesolucoesdigitais
        </span>
      </div>
    </div>
  );
};
