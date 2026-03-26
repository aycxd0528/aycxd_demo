import { motion } from 'framer-motion';
import BorderGlow from '../BorderGlow';
import { Brain, Cpu, Globe, Smartphone } from 'lucide-react';

interface Skill {
  name: string;
  icon: typeof Brain;
  iconColor?: string;
}

const skills: Skill[] = [
  {
    name: 'AI Agent',
    icon: Brain,
  },
  {
    name: 'C++',
    icon: Cpu,
  },
  {
    name: 'Flutter',
    icon: Smartphone,
    iconColor: '#02569B',
  },
  {
    name: 'React',
    icon: Globe,
    iconColor: '#61DAFB',
  },
];

interface SkillCardProps {
  skill: Skill;
  index: number;
}

const SkillCard = ({ skill, index }: SkillCardProps) => {
  const Icon = skill.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: index * 0.15,
        ease: 'easeOut',
      }}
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
          <Icon 
            className="w-5 h-5 flex-shrink-0" 
            style={{ color: skill.iconColor || '#ffffff' }}
          />
          <span className="text-sm font-medium text-white">
            {skill.name}
          </span>
        </div>
      </BorderGlow>
    </motion.div>
  );
};

export const TechStack = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="mb-16"
    >
      <h3 className="text-2xl font-bold text-white mb-8 text-center">
        技术栈
      </h3>
      <div className="flex flex-wrap justify-center gap-3">
        {skills.map((skill, index) => (
          <SkillCard key={skill.name} skill={skill} index={index} />
        ))}
      </div>
    </motion.div>
  );
};
