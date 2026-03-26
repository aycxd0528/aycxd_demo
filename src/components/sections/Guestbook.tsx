import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';
import BorderGlow from '../BorderGlow';

export const Guestbook = () => {
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      console.log('发送留言:', message);
      setMessage('');
    }
  };

  return (
    <div className="h-full w-full flex items-center justify-center px-4 py-20">
      <div className="max-w-2xl w-full">
        {/* 标题 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            留言墙
          </h2>
          <p className="text-gray-300 text-lg">
            在这里留下你的足迹
          </p>
        </motion.div>

        {/* 留言输入框 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full"
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* 输入框 */}
            <BorderGlow
              color="#3b82f6"
              opacity={0.3}
              blur={10}
              borderRadius={12}
              className="w-full"
            >
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="写下你的留言..."
                className="w-full h-32 bg-black/50 backdrop-blur-sm border border-white/10 rounded-xl p-4 text-white placeholder-gray-400 resize-none focus:outline-none focus:border-blue-500/50 transition-colors"
              />
            </BorderGlow>

            {/* 发送按钮 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex justify-end"
            >
              <BorderGlow
                color="#8b5cf6"
                opacity={0.4}
                blur={12}
                borderRadius={12}
                className="inline-block"
              >
                <button
                  type="submit"
                  className="flex items-center gap-2 px-6 py-3 bg-black/50 backdrop-blur-sm border border-white/10 rounded-xl text-white font-medium hover:bg-black/70 transition-colors"
                >
                  <Send className="w-4 h-4" />
                  发送留言
                </button>
              </BorderGlow>
            </motion.div>
          </form>
        </motion.div>

        {/* 提示文字 */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center text-gray-400 text-sm mt-8"
        >
          你的留言将在这里展示，与其他访客分享你的想法
        </motion.p>
      </div>
    </div>
  );
};
