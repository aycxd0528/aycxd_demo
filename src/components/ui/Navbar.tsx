import { motion } from 'framer-motion';
import { Home, BookOpen, MessageSquare, User } from 'lucide-react';

interface NavItem {
  id: string;
  label: string;
  icon: typeof Home;
  index: number;
}

interface NavbarProps {
  activeSection: number;
  onNavigate: (index: number) => void;
}

const navItems: NavItem[] = [
  { id: 'hero', label: '首页', icon: Home, index: 0 },
  { id: 'blog', label: '博客', icon: BookOpen, index: 1 },
  { id: 'guestbook', label: '留言', icon: MessageSquare, index: 2 },
  { id: 'about', label: '关于', icon: User, index: 3 },
];

export const Navbar = ({ activeSection, onNavigate }: NavbarProps) => {
  return (
    <motion.nav
      className="bg-black/20 backdrop-blur-lg border-b border-white/10"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <motion.div
            className="text-xl font-bold text-white cursor-pointer"
            whileHover={{ scale: 1.05 }}
            onClick={() => onNavigate(0)}
          >
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              aycxd
            </span>
          </motion.div>
          
          <div className="flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.index;
              
              return (
                <motion.button
                  key={item.id}
                  onClick={() => onNavigate(item.index)}
                  className={`relative px-4 py-2 rounded-lg flex items-center gap-2 transition-colors ${
                    isActive
                      ? 'text-white'
                      : 'text-gray-400 hover:text-white'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-medium hidden md:inline">
                    {item.label}
                  </span>
                  
                  {isActive && (
                    <motion.div
                      className="absolute inset-0 bg-white/10 rounded-lg"
                      layoutId="activeTab"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </motion.nav>
  );
};
