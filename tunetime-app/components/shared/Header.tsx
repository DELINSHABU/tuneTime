'use client';

import { motion } from 'framer-motion';
import { Music, User } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface HeaderProps {
  userName?: string;
  userPhoto?: string;
  hideWelcome?: boolean;
  onAvatarClick?: () => void;
}

export function Header({ userName, userPhoto, hideWelcome, onAvatarClick }: HeaderProps) {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="sticky top-0 z-10 bg-background dark:bg-[#101022] p-4 pb-2"
    >
      <div className="flex items-center justify-between h-12">
        <motion.div
          className="flex items-center gap-3"
          whileHover={{ scale: 1.02 }}
          transition={{ type: 'spring', stiffness: 400 }}
        >
          <Music className="text-accent dark:text-[#A8DADC] w-6 h-6" />
          <h1 className="text-xl font-bold text-primary dark:text-[#F1FAEE]">
            TuneTime
          </h1>
        </motion.div>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onAvatarClick}
          className="cursor-pointer"
        >
          <Avatar className="w-10 h-10 border-2 border-accent dark:border-[#A8DADC]/30">
            <AvatarImage src={userPhoto} alt={userName} />
            <AvatarFallback className="bg-card dark:bg-[#19192C]">
              <User className="w-5 h-5 text-primary dark:text-[#F1FAEE]" />
            </AvatarFallback>
          </Avatar>
        </motion.button>
      </div>
      
      {userName && !hideWelcome && (
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.3 }}
          className="text-2xl font-bold text-primary dark:text-[#F1FAEE] mt-2"
        >
          Welcome back, {userName}!
        </motion.p>
      )}
    </motion.header>
  );
}
