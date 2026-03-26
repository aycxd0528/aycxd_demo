import { motion } from 'framer-motion';
import GradientText from '../GradientText';
import { ChevronDown } from 'lucide-react';

export const HeroSection = () => {
  return (
    <div className="h-full w-full flex items-center justify-center px-4">
      <div className="text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.h1
            className="text-6xl md:text-8xl font-bold mb-6"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <GradientText
              colors={['#3b82f6', '#8b5cf6', '#06b6d4', '#c0c0c0']}
              animationSpeed={6}
              className="inline-block text-6xl md:text-8xl font-bold"
            >
              你好，我是
            </GradientText>
            <br />
            <GradientText
              colors={['#06b6d4', '#8b5cf6', '#3b82f6', '#c0c0c0']}
              animationSpeed={6}
              className="inline-block mt-2 text-6xl md:text-8xl font-bold"
            >
              aycxd
            </GradientText>
          </motion.h1>
          
          <motion.p
            className="text-xl md:text-2xl text-gray-300 mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            前端工程师 · 创意开发者 · 技术探索者
          </motion.p>
          
          <motion.div
            className="flex gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
          >
            <motion.button
              className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full text-white font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              探索作品
            </motion.button>
            <motion.button
              className="px-8 py-3 border border-gray-400 rounded-full text-gray-300 font-semibold hover:bg-white/10 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              了解更多
            </motion.button>
          </motion.div>
        </motion.div>
        
        <motion.div
          className="mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ duration: 2, delay: 1.5, repeat: Infinity }}
        >
          <ChevronDown className="w-8 h-8 text-gray-400 mx-auto" />
          <p className="text-sm text-gray-500 mt-2">滚动或使用方向键切换页面</p>
        </motion.div>
      </div>
    </div>
  );
};
