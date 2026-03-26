import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Navbar } from './components/ui/Navbar';
import { HeroSection } from './components/sections/HeroSection';
import { TechBlog } from './components/sections/TechBlog';
import { Guestbook } from './components/sections/Guestbook';
import { AboutMe } from './components/sections/AboutMe';
import LiquidEther from './components/LiquidEther';
import Prism from './components/Prism';
import Galaxy from './components/Galaxy';
import DarkVeil from './components/DarkVeil';
import Particles from './components/Particles';

// 引入所有 React Bits 组件的 CSS
import './components/LiquidEther.css';
import './components/GradientText.css';
import './components/BorderGlow.css';
import './components/BorderBeam.css';
import './components/Prism.css';
import './components/Galaxy.css';
import './components/DarkVeil.css';
import './components/Particles.css';

// 防抖函数
function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null;
  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

// 页面切换动画配置
const pageVariants = {
  initial: (direction: number) => ({
    x: direction > 0 ? '100%' : '-100%',
    opacity: 0,
  }),
  animate: {
    x: 0,
    opacity: 1,
    transition: {
      x: { type: 'spring', stiffness: 300, damping: 30 },
      opacity: { duration: 0.5 },
    },
  },
  exit: (direction: number) => ({
    x: direction > 0 ? '-100%' : '100%',
    opacity: 0,
    transition: {
      x: { type: 'spring', stiffness: 300, damping: 30 },
      opacity: { duration: 0.3 },
    },
  }),
};

// 背景渐变动画配置
const backgroundVariants = {
  visible: {
    opacity: 1,
    transition: { duration: 0.8, ease: 'easeInOut' },
  },
  hidden: {
    opacity: 0,
    transition: { duration: 0.8, ease: 'easeInOut' },
  },
};

function App() {
  const [activeSection, setActiveSection] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const sections = [
    { id: 'hero', component: <HeroSection /> },
    { id: 'blog', component: <TechBlog /> },
    { id: 'guestbook', component: <Guestbook /> },
    { id: 'about', component: <AboutMe /> },
  ];

  // 切换页面的函数
  const changeSection = useCallback((newSection: number) => {
    if (isTransitioning || newSection === activeSection) return;
    if (newSection < 0 || newSection >= sections.length) return;

    setDirection(newSection > activeSection ? 1 : -1);
    setIsTransitioning(true);
    setActiveSection(newSection);

    // 防止快速连续切换
    setTimeout(() => setIsTransitioning(false), 800);
  }, [activeSection, isTransitioning, sections.length]);

  // 滚轮事件处理（防抖）
  const handleWheel = useCallback(
    debounce((e: WheelEvent) => {
      if (isTransitioning) return;
      
      if (e.deltaY > 50) {
        // 向下滚动
        changeSection(activeSection + 1);
      } else if (e.deltaY < -50) {
        // 向上滚动
        changeSection(activeSection - 1);
      }
    }, 100),
    [changeSection, activeSection, isTransitioning]
  );

  // 键盘事件处理
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (isTransitioning) return;

      switch (e.key) {
        case 'ArrowDown':
        case 'ArrowRight':
          changeSection(activeSection + 1);
          break;
        case 'ArrowUp':
        case 'ArrowLeft':
          changeSection(activeSection - 1);
          break;
      }
    },
    [changeSection, activeSection, isTransitioning]
  );

  // 添加事件监听
  useEffect(() => {
    window.addEventListener('wheel', handleWheel);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleWheel, handleKeyDown]);

  // 导航栏切换页面
  const navigateTo = (index: number) => {
    changeSection(index);
  };

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black">
      {/* 一镜到底的背景层 */}
      <div className="fixed inset-0 z-0">
        {/* LiquidEther 背景 - 欢迎页 */}
        <motion.div
          className="absolute inset-0"
          variants={backgroundVariants}
          initial="hidden"
          animate={activeSection === 0 ? 'visible' : 'hidden'}
        >
          <LiquidEther
            colors={['#3b82f6', '#8b5cf6', '#06b6d4']}
            autoDemo={true}
            autoSpeed={0.3}
            mouseForce={15}
          />
        </motion.div>

        {/* Prism 背景 - 技术博客 */}
        <motion.div
          className="absolute inset-0"
          variants={backgroundVariants}
          initial="hidden"
          animate={activeSection === 1 ? 'visible' : 'hidden'}
        >
          <Prism />
        </motion.div>

        {/* Particles 背景 - 留言墙 */}
        <motion.div
          className="absolute inset-0"
          variants={backgroundVariants}
          initial="hidden"
          animate={activeSection === 2 ? 'visible' : 'hidden'}
        >
          <Particles
            count={200}
            colors={['#3b82f6', '#8b5cf6', '#06b6d4']}
            size={2}
            spread={3}
          />
        </motion.div>

        {/* DarkVeil 背景 - 关于我页面 */}
        <motion.div
          className="absolute inset-0"
          variants={backgroundVariants}
          initial="hidden"
          animate={activeSection === 3 ? 'visible' : 'hidden'}
        >
          <DarkVeil speed={0.5} />
        </motion.div>
      </div>

      {/* 导航栏 */}
      <div className="fixed top-0 left-0 right-0 z-50">
        <Navbar activeSection={activeSection} onNavigate={navigateTo} />
      </div>

      {/* 内容层 - 页面切换动画 */}
      <div className="relative z-10 h-full w-full">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={activeSection}
            custom={direction}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="absolute inset-0 h-full w-full flex items-center justify-center"
          >
            {sections[activeSection].component}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 页面指示器 */}
      <div className="fixed right-8 top-1/2 transform -translate-y-1/2 z-50 flex flex-col gap-3">
        {sections.map((section, index) => (
          <motion.button
            key={section.id}
            onClick={() => navigateTo(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              activeSection === index
                ? 'bg-white scale-125'
                : 'bg-white/30 hover:bg-white/50'
            }`}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
