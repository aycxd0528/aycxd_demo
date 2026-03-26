import { motion } from 'framer-motion';
import { CSSProperties, ReactElement, useEffect, useRef, useState } from 'react';

interface BorderBeamProps {
  children: ReactElement;
  className?: string;
  colorFrom?: string;
  colorTo?: string;
  delay?: number;
  duration?: number;
  size?: number;
  borderWidth?: number;
}

export const BorderBeam = ({
  children,
  className = '',
  colorFrom = '#6366f1',
  colorTo = '#a855f7',
  delay = 0,
  duration = 6,
  size = 200,
  borderWidth = 2,
}: BorderBeamProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    if (ref.current) {
      const { offsetWidth, offsetHeight } = ref.current;
      setDimensions({ width: offsetWidth, height: offsetHeight });
    }
  }, [children]);

  useEffect(() => {
    const perimeter = 2 * (dimensions.width + dimensions.height);
    const animate = () => {
      setPosition((prev) => {
        const newX = (prev.x + 1) % perimeter;
        return { x: newX, y: 0 };
      });
    };

    const interval = setInterval(animate, (duration * 1000) / perimeter);
    return () => clearInterval(interval);
  }, [dimensions, duration]);

  const getBeamPosition = () => {
    const { width, height } = dimensions;
    const perimeter = 2 * (width + height);
    const pos = position.x % perimeter;

    if (pos < width) {
      return { x: pos, y: 0, side: 'top' };
    } else if (pos < width + height) {
      return { x: width, y: pos - width, side: 'right' };
    } else if (pos < 2 * width + height) {
      return { x: width - (pos - width - height), y: height, side: 'bottom' };
    } else {
      return { x: 0, y: height - (pos - 2 * width - height), side: 'left' };
    }
  };

  const beamPos = getBeamPosition();

  return (
    <motion.div
      ref={ref}
      className={`relative ${className}`}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      {children}
      <motion.div
        className="absolute pointer-events-none"
        style={{
          width: size,
          height: borderWidth,
          background: `linear-gradient(90deg, ${colorFrom}, ${colorTo})`,
          borderRadius: borderWidth,
          filter: 'blur(4px)',
          boxShadow: `0 0 10px ${colorFrom}, 0 0 20px ${colorTo}`,
        }}
        initial={{ opacity: 0 }}
        animate={{
          opacity: 1,
          x: beamPos.side === 'top' || beamPos.side === 'bottom' 
            ? beamPos.x - size / 2 
            : beamPos.side === 'left' ? -borderWidth : dimensions.width - borderWidth,
          y: beamPos.side === 'left' || beamPos.side === 'right'
            ? beamPos.y - size / 2
            : beamPos.side === 'top' ? -borderWidth : dimensions.height - borderWidth,
          rotate: beamPos.side === 'top' || beamPos.side === 'bottom' ? 0 : 90,
        }}
        transition={{
          duration: 0.1,
          delay,
          repeat: Infinity,
          repeatType: 'loop',
        }}
      />
    </motion.div>
  );
};

interface GradientTextProps {
  children: React.ReactNode;
  className?: string;
  colors?: string[];
}

export const GradientText = ({
  children,
  className = '',
  colors = ['#3b82f6', '#8b5cf6', '#06b6d4', '#3b82f6'],
}: GradientTextProps) => {
  const gradientStyle: CSSProperties = {
    background: `linear-gradient(90deg, ${colors.join(', ')})`,
    backgroundSize: '300% 300%',
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    animation: 'gradient-x 3s ease infinite',
  };

  return (
    <span className={className} style={gradientStyle}>
      {children}
    </span>
  );
};
