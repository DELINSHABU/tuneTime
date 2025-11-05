'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Users, MessageCircle, Folder, Calendar, UserCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

type NavItem = {
  href: string;
  icon: React.ElementType;
  label: string;
  badge?: number;
};

interface BottomNavProps {
  role: 'student' | 'teacher';
}

const studentNavItems: NavItem[] = [
  { href: '/student/dashboard', icon: Home, label: 'Dashboard' },
  { href: '/student/instructors', icon: Users, label: 'Instructors' },
  { href: '/student/messages', icon: MessageCircle, label: 'Messages' },
  { href: '/student/library', icon: Folder, label: 'Library' },
];

const teacherNavItems: NavItem[] = [
  { href: '/teacher/dashboard', icon: Home, label: 'Dashboard' },
  { href: '/teacher/schedule', icon: Calendar, label: 'Schedule' },
  { href: '/teacher/messages', icon: MessageCircle, label: 'Messages', badge: 2 },
  { href: '/teacher/students', icon: UserCircle, label: 'Students' },
];

export function BottomNav({ role }: BottomNavProps) {
  const pathname = usePathname();
  const navItems = role === 'student' ? studentNavItems : teacherNavItems;

  return (
    <motion.nav
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3, delay: 0.2 }}
      className="fixed bottom-0 left-0 right-0 h-20 bg-card/90 dark:bg-[#19192C]/90 backdrop-blur-sm border-t border-border dark:border-white/10 z-50"
    >
      <div className="flex h-full items-center justify-around px-2">
        {navItems.map((item, index) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link key={item.href} href={item.href} className="relative">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="flex flex-col items-center gap-1 px-3 py-2"
              >
                <div className="relative">
                  <Icon
                    className={`w-6 h-6 transition-colors ${
                      isActive
                        ? 'text-accent dark:text-[#A8DADC]'
                        : 'text-muted-foreground dark:text-[#A8DADC]/60'
                    }`}
                    strokeWidth={isActive ? 2.5 : 2}
                  />
                  {item.badge && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 500, delay: 0.3 }}
                      className="absolute -top-1 -right-1"
                    >
                      <Badge
                        variant="destructive"
                        className="h-4 w-4 p-0 flex items-center justify-center text-[10px] bg-secondary dark:bg-[#E63946]"
                      >
                        {item.badge}
                      </Badge>
                    </motion.div>
                  )}
                </div>
                <span
                  className={`text-xs transition-all ${
                    isActive
                      ? 'font-bold text-accent dark:text-[#A8DADC]'
                      : 'font-medium text-muted-foreground dark:text-[#A8DADC]/60'
                  }`}
                >
                  {item.label}
                </span>
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-accent dark:bg-[#A8DADC]"
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                )}
              </motion.div>
            </Link>
          );
        })}
      </div>
    </motion.nav>
  );
}
