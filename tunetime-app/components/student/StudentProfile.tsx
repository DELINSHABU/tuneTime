'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Clock, Flame, Edit, Lock } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { AnimatedCard } from '@/components/animations/AnimatedCard';

interface StudentProfileProps {
  onClose: () => void;
  userName: string;
  userPhoto: string;
  instrument: string;
}

export function StudentProfile({ onClose, userName, userPhoto, instrument }: StudentProfileProps) {
  const stats = [
    { icon: Calendar, value: '24', label: 'Classes Attended', color: '#E63946' },
    { icon: Clock, value: '52', label: 'Hours Logged', color: '#E63946' },
    { icon: Flame, value: '12', label: 'Lesson Streak', color: '#E63946' },
  ];

  const achievements = [
    {
      id: 1,
      title: 'First Chord',
      icon: '🎸',
      unlocked: true,
      active: true,
      gradient: 'from-[#1D3557]/30 to-[#1D3557]/10',
      shadow: 'shadow-[0_0_15px_-3px_rgba(230,57,70,0.4)]',
    },
    {
      id: 2,
      title: 'Rhythm Rookie',
      icon: '🎵',
      unlocked: true,
      active: false,
    },
    {
      id: 3,
      title: 'Scale Explorer',
      icon: '🎼',
      unlocked: true,
      active: false,
    },
    {
      id: 4,
      title: '10-Lesson Mark',
      icon: '🏆',
      unlocked: true,
      active: false,
    },
    {
      id: 5,
      title: 'Locked',
      locked: true,
    },
    {
      id: 6,
      title: 'Locked',
      locked: true,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-[#101022] z-50 overflow-y-auto"
    >
      {/* Header */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="sticky top-0 z-10 bg-[#101022]/90 backdrop-blur-sm border-b border-[#457B9D]/20 p-4"
      >
        <div className="flex items-center justify-between">
          <motion.button
            whileHover={{ scale: 1.05, x: -4 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClose}
            className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-[#19192C] transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-[#A8DADC]" />
          </motion.button>
          <h1 className="text-lg font-bold text-[#F1FAEE]">My Profile</h1>
          <div className="w-10" /> {/* Spacer */}
        </div>
      </motion.header>

      <main className="pb-24">
        {/* Profile Section */}
        <section className="flex flex-col items-center p-6 pt-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            className="relative mb-4"
          >
            <Avatar className="w-32 h-32 border-4 border-[#1D3557]/50">
              <AvatarImage src={userPhoto} alt={userName} />
              <AvatarFallback className="bg-[#457B9D] text-white text-3xl">
                {userName.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="absolute bottom-1 right-1 flex h-9 w-9 items-center justify-center rounded-full bg-[#1D3557] text-white shadow-md hover:bg-[#1D3557]/90"
            >
              <Edit className="w-4 h-4" />
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-center"
          >
            <h2 className="text-2xl font-bold text-[#F1FAEE] mb-1">{userName}</h2>
            <p className="text-[#E63946] text-base">{instrument}</p>
          </motion.div>
        </section>

        {/* Stats Section */}
        <section className="flex flex-wrap gap-3 px-4 py-3">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <AnimatedCard
                key={stat.label}
                delay={0.3 + index * 0.1}
                className="flex-1 min-w-[100px] bg-[#19192C] border border-[#457B9D]/30 p-4"
              >
                <div className="flex flex-col items-center text-center gap-2">
                  <Icon className="w-6 h-6" style={{ color: stat.color }} />
                  <p className="text-2xl font-bold text-[#F1FAEE]">{stat.value}</p>
                  <p className="text-sm text-[#A8DADC]/70">{stat.label}</p>
                </div>
              </AnimatedCard>
            );
          })}
        </section>

        {/* Achievements Section */}
        <header className="px-4 pb-3 pt-8">
          <h2 className="text-[22px] font-bold text-[#F1FAEE]">Achievements</h2>
        </header>

        <section className="grid grid-cols-3 gap-4 px-4">
          {achievements.map((achievement, index) => (
            <AnimatedCard
              key={achievement.id}
              delay={0.6 + index * 0.05}
              hover={!achievement.locked}
              className={`aspect-square flex flex-col items-center justify-center p-3 rounded-lg border-2 ${
                achievement.locked
                  ? 'bg-[#19192C]/50 border-[#457B9D]/30 border-dashed opacity-50'
                  : achievement.active
                  ? `bg-gradient-to-b ${achievement.gradient} border-[#E63946] ${achievement.shadow}`
                  : 'bg-[#19192C] border-[#457B9D]/30'
              }`}
            >
              {achievement.locked ? (
                <>
                  <Lock className="w-12 h-12 text-[#A8DADC]/30 mb-2" />
                  <p className="text-xs text-[#A8DADC]/60 text-center font-medium">
                    {achievement.title}
                  </p>
                </>
              ) : (
                <>
                  <div className="relative">
                    <span className="text-5xl">{achievement.icon}</span>
                    {achievement.active && (
                      <div className="absolute -top-1 -right-1">
                        <span className="relative flex h-3 w-3">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E63946] opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-3 w-3 bg-[#E63946] border-2 border-[#101022]"></span>
                        </span>
                      </div>
                    )}
                  </div>
                  <p className="text-xs text-[#F1FAEE] text-center font-bold mt-2">
                    {achievement.title}
                  </p>
                </>
              )}
            </AnimatedCard>
          ))}
        </section>
      </main>
    </motion.div>
  );
}
