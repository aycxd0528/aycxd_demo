import { motion } from 'framer-motion';
import BorderGlow from '../BorderGlow';
import { GitBranch, Mail } from 'lucide-react';

interface ContactButtonProps {
  icon: typeof GitBranch;
  label: string;
  href: string;
  color: string;
}

export const ContactButton = ({ 
  icon: Icon, 
  label, 
  href,
  color,
}: ContactButtonProps) => {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <BorderGlow
        backgroundColor="#000000"
        borderRadius={12}
        glowRadius={30}
        glowIntensity={0.8}
        colors={['#06b6d4', '#8b5cf6', '#3b82f6']}
        fillOpacity={0.3}
        className="inline-block"
      >
        <div className="flex items-center gap-2 px-4 py-3">
          <Icon className="w-5 h-5 flex-shrink-0" style={{ color }} />
          <span className="text-sm font-medium text-white">{label}</span>
        </div>
      </BorderGlow>
    </motion.a>
  );
};
