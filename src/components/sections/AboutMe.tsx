import { motion } from 'framer-motion';
import GradientText from '../GradientText';
import { TechStack } from '../ui/TechStack';
import { ContactButton } from '../ui/ContactButton';
import { GitBranch, Mail } from 'lucide-react';

export const AboutMe = () => {
  return (
    <div className="h-full w-full flex items-center justify-center px-4 py-20">
      <div className="max-w-4xl w-full">
        {/* 标题 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            关于我
          </h2>
          <p className="text-gray-300 text-lg">
            热爱技术，追求极致
          </p>
        </motion.div>
        
        {/* 简介 - 使用 GradientText */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16"
        >
          <div className="bg-black/30 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
            <div className="space-y-4">
              <GradientText
                colors={['#3b82f6', '#8b5cf6', '#06b6d4', '#3b82f6']}
                animationSpeed={6}
                className="text-lg leading-relaxed"
              >
                👋 你好！我是一名热爱前端开发和创意编程的工程师。
              </GradientText>
              <GradientText
                colors={['#06b6d4', '#8b5cf6', '#3b82f6', '#06b6d4']}
                animationSpeed={6}
                className="text-lg leading-relaxed"
              >
                🎨 我专注于构建高性能、视觉震撼的 Web 应用，擅长将复杂的技术概念转化为优雅的用户体验。
              </GradientText>
              <GradientText
                colors={['#8b5cf6', '#3b82f6', '#06b6d4', '#8b5cf6']}
                animationSpeed={6}
                className="text-lg leading-relaxed"
              >
                🚀 在这个网站上，你可以看到我对 Three.js、Framer Motion 和现代前端技术的探索与实践。
              </GradientText>
            </div>
          </div>
        </motion.div>
        
        {/* 技术栈 */}
        <TechStack />
        
        {/* 联系方式 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="text-2xl font-bold text-white mb-8 text-center">
            联系方式
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            <ContactButton
              icon={GitBranch}
              label="GitHub"
              href="https://github.com/aycxd"
              color="#ffffff"
              colorFrom="#1d4ed8"
              colorTo="#6d28d9"
            />
            <ContactButton
              icon={Mail}
              label="aycxd@gmail.com"
              href="mailto:aycxd@gmail.com"
              color="#ea4335"
              colorFrom="#1d4ed8"
              colorTo="#6d28d9"
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
};
