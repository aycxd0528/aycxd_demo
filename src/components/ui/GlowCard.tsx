import { motion } from 'framer-motion';
import { User, Clock } from 'lucide-react';

interface Message {
  id: number;
  author: string;
  content: string;
  time: string;
  image?: string;
}

interface GlowCardProps {
  message: Message;
  index: number;
}

export const GlowCard = ({ message, index }: GlowCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: 'easeOut',
      }}
      className="group relative"
    >
      {/* 卡片本体 - 纯黑背景 */}
      <div className="relative bg-black border border-white/10 rounded-lg overflow-hidden transition-all duration-300">
        {/* Hover 时的边框发光效果 */}
        <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
          {/* 发光边框 - 使用 conic-gradient */}
          <div
            className="absolute inset-0 rounded-lg"
            style={{
              background: `conic-gradient(from 0deg at 50% 50%, 
                #06b6d4 0deg, 
                #8b5cf6 90deg, 
                #ec4899 180deg, 
                #06b6d4 270deg, 
                #06b6d4 360deg)`,
              padding: '1px',
              WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              WebkitMaskComposite: 'xor',
              maskComposite: 'exclude',
            }}
          />
          {/* 光晕效果 */}
          <div
            className="absolute -inset-2 rounded-lg blur-xl opacity-30"
            style={{
              background: `conic-gradient(from 0deg at 50% 50%, 
                #06b6d4 0deg, 
                #8b5cf6 90deg, 
                #ec4899 180deg, 
                #06b6d4 270deg, 
                #06b6d4 360deg)`,
            }}
          />
        </div>

        {/* 卡片内容 */}
        <div className="relative p-4 z-10">
          {/* 图片（如果有） */}
          {message.image && (
            <div className="mb-3 rounded-md overflow-hidden">
              <img
                src={message.image}
                alt="留言图片"
                className="w-full h-32 object-cover"
              />
            </div>
          )}

          {/* 用户信息 */}
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-semibold text-white">
              {message.author}
            </span>
          </div>

          {/* 留言内容 */}
          <p className="text-sm text-gray-300 mb-3 leading-relaxed">
            {message.content}
          </p>

          {/* 时间戳 */}
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <Clock className="w-3 h-3" />
            <span>{message.time}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
