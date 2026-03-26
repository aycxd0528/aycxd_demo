import { motion } from 'framer-motion';
import BorderGlow from '../BorderGlow';
import { Calendar, Clock, Tag } from 'lucide-react';

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
}

const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: '深入理解 React 18 并发特性',
    excerpt: '探索 React 18 中的并发渲染机制，了解 Suspense、Transitions 和自动批处理如何提升应用性能...',
    date: '2024-03-15',
    readTime: '8 分钟',
    tags: ['React', '性能优化'],
  },
  {
    id: 2,
    title: 'Three.js 着色器艺术创作指南',
    excerpt: '从基础到进阶，学习如何使用 GLSL 着色器创建令人惊叹的视觉效果和交互式艺术作品...',
    date: '2024-03-10',
    readTime: '12 分钟',
    tags: ['Three.js', 'WebGL'],
  },
  {
    id: 3,
    title: 'Framer Motion 高级动画技巧',
    excerpt: '掌握 Framer Motion 的高级用法，创建流畅的页面过渡、手势交互和复杂的动画序列...',
    date: '2024-03-05',
    readTime: '10 分钟',
    tags: ['动画', 'Framer Motion'],
  },
  {
    id: 4,
    title: 'Tailwind CSS 最佳实践',
    excerpt: '学习如何高效使用 Tailwind CSS，构建可维护的样式系统，避免常见陷阱和性能问题...',
    date: '2024-02-28',
    readTime: '6 分钟',
    tags: ['CSS', 'Tailwind'],
  },
];

const BlogCard = ({ post }: { post: BlogPost }) => {
  return (
    <BorderGlow
      glowColor="260 80 70"
      backgroundColor="rgba(15, 15, 35, 0.6)"
      borderRadius={16}
      glowRadius={30}
      colors={['#6366f1', '#8b5cf6', '#a855f7']}
    >
      <motion.div
        className="p-6 h-full cursor-pointer"
        whileHover={{ y: -5 }}
        transition={{ duration: 0.3 }}
      >
        <h3 className="text-xl font-bold text-white mb-3 line-clamp-2">
          {post.title}
        </h3>
        <p className="text-gray-300 text-sm mb-4 line-clamp-3">
          {post.excerpt}
        </p>
        
        <div className="flex items-center gap-4 text-xs text-gray-400 mb-3">
          <div className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            <span>{post.date}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            <span>{post.readTime}</span>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 bg-purple-500/20 text-purple-300 rounded-full text-xs flex items-center gap-1"
            >
              <Tag className="w-2 h-2" />
              {tag}
            </span>
          ))}
        </div>
      </motion.div>
    </BorderGlow>
  );
};

export const TechBlog = () => {
  return (
    <div className="h-full w-full flex items-center justify-center px-4 py-20">
      <div className="max-w-6xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            技术博客
          </h2>
          <p className="text-gray-300 text-lg">
            分享前端开发、动画设计和创意编程的心得体会
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {blogPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <BlogCard post={post} />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
