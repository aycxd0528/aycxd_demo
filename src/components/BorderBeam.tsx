import { useRef, useEffect } from 'react';
import './BorderBeam.css';

interface BorderBeamProps {
  children: React.ReactNode;
  className?: string;
  colorFrom?: string;
  colorTo?: string;
  duration?: number;
  borderWidth?: number;
  borderRadius?: number;
}

export const BorderBeam = ({
  children,
  className = '',
  colorFrom = '#00ffff',
  colorTo = '#1d4ed8',
  duration = 3,
  borderWidth = 1,
  borderRadius = 12,
}: BorderBeamProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={containerRef}
      className={`border-beam-container ${className}`}
      style={{
        '--beam-color-from': colorFrom,
        '--beam-color-to': colorTo,
        '--beam-duration': `${duration}s`,
        '--beam-border-width': `${borderWidth}px`,
        '--beam-border-radius': `${borderRadius}px`,
      } as React.CSSProperties}
    >
      {/* 按钮本体 - 纯色背景，无发光 */}
      <div className="border-beam-body" />
      
      {/* 默认边框 */}
      <div className="border-beam-default-border" />
      
      {/* Hover 时的流光边框层 */}
      <div className="border-beam-glow-wrapper">
        <div className="border-beam-glow" />
        <div className="border-beam-mask" />
      </div>
      
      {/* 柔和光晕效果 */}
      <div className="border-beam-halo" />
      
      {/* 内容层 */}
      <div className="border-beam-content">
        {children}
      </div>
    </div>
  );
};
