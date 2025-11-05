'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Header } from '@/components/shared/Header';
import { PageTransition } from '@/components/animations/PageTransition';
import { Home, Users, MessageCircle, Folder } from 'lucide-react';
import { DashboardSection } from '@/components/student/DashboardSection';
import { InstructorsSection } from '@/components/student/InstructorsSection';
import { MessagesSection } from '@/components/student/MessagesSection';
import { LibrarySection } from '@/components/student/LibrarySection';

export default function StudentDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardSection />;
      case 'instructors':
        return <InstructorsSection />;
      case 'messages':
        return <MessagesSection />;
      case 'library':
        return <LibrarySection />;
      default:
        return <DashboardSection />;
    }
  };

  return (
    <PageTransition className="flex h-auto min-h-screen w-full flex-col bg-[#101022] pb-24">
      <Header userName="Alex" userPhoto="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200" />

      <div className="px-4 pt-5 pb-3">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="text-[#F1FAEE] text-[22px] font-bold leading-tight tracking-[-0.015em] pb-3"
        >
          Your Progress
        </motion.h2>

        <AnimatedCard delay={0.1} hover={false} className="bg-[#19192C] border-0 shadow-sm p-4">
          <div className="flex justify-between items-center mb-4">
            <p className="text-base font-bold text-[#F1FAEE]">Practice Streak</p>
            <div className="flex items-center gap-1 text-[#A8DADC] text-sm">
              <span>This week</span>
              <motion.span
                animate={{ rotate: [0, 180, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              >
                ▼
              </motion.span>
            </div>
          </div>

          <div className="flex justify-between items-end gap-2 text-center text-[#A8DADC] h-32">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => (
              <motion.div
                key={day}
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ delay: 0.2 + index * 0.1, duration: 0.5, type: 'spring' }}
                className="flex flex-col items-center gap-2 flex-1"
              >
                <div className="w-full bg-[#457B9D]/40 rounded-full flex-1 relative overflow-hidden">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${practiceData[index]}%` }}
                    transition={{ delay: 0.3 + index * 0.1, duration: 0.6, type: 'spring' }}
                    className={`w-full rounded-full absolute bottom-0 ${
                      index === 3
                        ? 'bg-[#E63946]'
                        : 'bg-[#A8DADC]'
                    }`}
                  />
                  {index === 3 && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.8, duration: 0.3 }}
                      className="absolute -top-6 left-1/2 -translate-x-1/2 bg-[#E63946] text-white text-xs font-bold px-2 py-0.5 rounded-full whitespace-nowrap"
                    >
                      Today
                    </motion.div>
                  )}
                </div>
                <p className={`text-xs ${index === 3 ? 'font-bold text-[#F1FAEE]' : ''}`}>
                  {day}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 text-center">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-[#101022] p-3 rounded-lg"
            >
              <motion.p
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.6, type: 'spring' }}
                className="text-xl font-bold text-[#F1FAEE]"
              >
                {currentStreak} days
              </motion.p>
              <p className="text-sm text-[#A8DADC]">Current Streak</p>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-[#101022] p-3 rounded-lg"
            >
              <motion.p
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.7, type: 'spring' }}
                className="text-xl font-bold text-[#F1FAEE]"
              >
                12 hours
              </motion.p>
              <p className="text-sm text-[#A8DADC]">Total Practice</p>
            </motion.div>
          </div>
        </AnimatedCard>
      </div>

      <motion.h2
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3, duration: 0.4 }}
        className="text-[#F1FAEE] text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5"
      >
        Your Next Class
      </motion.h2>

      <div className="flex overflow-x-auto scrollbar-hide px-4 gap-4 pb-4">
        {[
          {
            teacher: 'Sarah J.',
            title: 'Piano',
            time: 'Tomorrow at 4:00 PM',
            image: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=800',
          },
          {
            teacher: 'David L.',
            title: 'Guitar - Level 2',
            time: 'Friday at 6:30 PM',
            image: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=800',
          },
        ].map((classItem, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + index * 0.1, duration: 0.4 }}
            whileHover={{ y: -8 }}
            className="flex-shrink-0 w-64"
          >
            <div className="rounded-xl bg-[#19192C] shadow-sm overflow-hidden">
              <div
                className="w-full h-36 bg-cover bg-center"
                style={{ backgroundImage: `url(${classItem.image})` }}
              />
              <div className="p-4 space-y-3">
                <div>
                  <p className="text-[#F1FAEE] text-base font-bold">
                    {classItem.title} with {classItem.teacher}
                  </p>
                  <p className="text-[#A8DADC] text-sm">{classItem.time}</p>
                </div>
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button className="w-full bg-[#E63946] hover:bg-[#E63946]/90 text-white">
                    Join Class
                  </Button>
                </motion.div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.h2
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5, duration: 0.4 }}
        className="text-[#F1FAEE] text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5"
      >
        Recent Messages
      </motion.h2>

      <div className="flex flex-col px-4 gap-2">
        {[
          { name: 'Mark R.', message: 'Great job on the practice session today!', time: '2h ago', unread: true },
          { name: 'Sarah J.', message: 'Here is the sheet music we talked about.', time: '1d ago', unread: false },
        ].map((msg, index) => (
          <AnimatedCard
            key={index}
            delay={0.6 + index * 0.1}
            className="bg-[#19192C] border-0 shadow-sm"
          >
            <div className="flex items-center gap-4 min-h-[72px] p-3 justify-between">
              <div className="flex items-center gap-4">
                <Avatar className="h-12 w-12" />
                <div className="flex flex-col justify-center">
                  <p className="text-[#F1FAEE] text-base font-bold line-clamp-1">
                    {msg.name}
                  </p>
                  <p className="text-[#A8DADC] text-sm line-clamp-2">
                    {msg.message}
                  </p>
                </div>
              </div>
              <div className="shrink-0 text-right">
                <p className="text-[#A8DADC] text-xs">{msg.time}</p>
                {msg.unread && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.8 + index * 0.1, type: 'spring' }}
                    className="h-2 w-2 rounded-full bg-[#E63946] mt-1 ml-auto"
                  />
                )}
              </div>
            </div>
          </AnimatedCard>
        ))}
      </div>

      <motion.h2
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.7, duration: 0.4 }}
        className="text-[#F1FAEE] text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5"
      >
        New from Your Instructors
      </motion.h2>

      <div className="flex flex-col px-4 gap-2">
        {[
          { name: 'Guitar Tablature.pdf', teacher: 'Mark R.', time: 'Today', icon: FileText },
          { name: 'Warm-up Exercise Video', teacher: 'Sarah J.', time: 'Yesterday', icon: Video },
        ].map((resource, index) => {
          const Icon = resource.icon;
          return (
            <AnimatedCard
              key={index}
              delay={0.8 + index * 0.1}
              className="bg-[#19192C] border-0 shadow-sm"
            >
              <motion.div
                whileHover={{ x: 4 }}
                className="flex items-center gap-4 p-4 min-h-[72px]"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#A8DADC]/20">
                  <Icon className="text-[#A8DADC] w-6 h-6" />
                </div>
                <div className="flex-grow">
                  <p className="text-[#F1FAEE] font-medium">{resource.name}</p>
                  <p className="text-[#A8DADC] text-sm">
                    Shared by {resource.teacher} - {resource.time}
                  </p>
                </div>
                <motion.div whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }}>
                  <Download className="text-[#A8DADC] w-5 h-5 cursor-pointer" />
                </motion.div>
              </motion.div>
            </AnimatedCard>
          );
        })}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 h-20 bg-[#19192C]/90 backdrop-blur-sm border-t border-white/10 z-50">
        <div className="flex h-full items-center justify-around px-2">
          {[
            { id: 'dashboard', icon: Home, label: 'Dashboard' },
            { id: 'instructors', icon: Users, label: 'Instructors' },
            { id: 'messages', icon: MessageCircle, label: 'Messages' },
            { id: 'library', icon: Folder, label: 'Library' },
          ].map((item, index) => {
            const isActive = activeTab === item.id;
            const Icon = item.icon;

            return (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab(item.id)}
                className="flex flex-col items-center gap-1 px-3 py-2 relative"
              >
                <Icon
                  className={`w-6 h-6 transition-colors ${
                    isActive
                      ? 'text-[#A8DADC]'
                      : 'text-[#A8DADC]/60'
                  }`}
                  strokeWidth={isActive ? 2.5 : 2}
                />
                <span
                  className={`text-xs transition-all ${
                    isActive
                      ? 'font-bold text-[#A8DADC]'
                      : 'font-medium text-[#A8DADC]/60'
                  }`}
                >
                  {item.label}
                </span>
                {isActive && (
                  <motion.div
                    layoutId="activeTabStudent"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#A8DADC]"
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
    </PageTransition>
  );
}
