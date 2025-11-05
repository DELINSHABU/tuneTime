'use client';

import { motion } from 'framer-motion';
import { Music, GraduationCap, Presentation } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PageTransition } from '@/components/animations/PageTransition';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <PageTransition className="relative flex h-screen min-h-[800px] w-full flex-col items-center justify-between overflow-hidden p-6 text-center">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center opacity-20"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=1920&h=1080&fit=crop')",
        }}
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-[#101022] via-[#101022]/80 to-[#101022]/50" />

      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="relative z-10 flex w-full flex-col items-center pt-16"
      >
        <motion.div
          className="flex items-center gap-3"
          whileHover={{ scale: 1.05 }}
          transition={{ type: 'spring', stiffness: 400, damping: 10 }}
        >
          <motion.div
            animate={{
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatDelay: 3,
            }}
          >
            <Music className="text-[#A8DADC] w-12 h-12" />
          </motion.div>
          <h1 className="text-4xl font-bold tracking-tight text-[#F1FAEE]">
            TuneTime
          </h1>
        </motion.div>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-4 max-w-xs text-lg text-[#A8DADC]"
        >
          Connect with music instructors and start your journey.
        </motion.p>
      </motion.div>

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="relative z-10 flex w-full max-w-md flex-col items-center gap-8 pb-8"
      >
        <div className="w-full">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mb-4 text-base font-semibold text-[#F1FAEE]"
          >
            I am a...
          </motion.p>
          
          <div className="grid grid-cols-2 gap-4">
            <Link href="/student/dashboard">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7, duration: 0.4 }}
                whileHover={{ 
                  scale: 1.05,
                  backgroundColor: 'rgba(168, 218, 220, 0.1)',
                }}
                whileTap={{ scale: 0.95 }}
                className="flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-[#457B9D] bg-[#19192C] py-8 transition-colors cursor-pointer"
              >
                <motion.div
                  animate={{
                    y: [0, -8, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    repeatDelay: 1,
                  }}
                >
                  <GraduationCap className="text-[#A8DADC] w-12 h-12" />
                </motion.div>
                <span className="font-bold text-[#F1FAEE] text-lg">Student</span>
              </motion.div>
            </Link>

            <Link href="/teacher/dashboard">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8, duration: 0.4 }}
                whileHover={{ 
                  scale: 1.05,
                  backgroundColor: 'rgba(168, 218, 220, 0.1)',
                }}
                whileTap={{ scale: 0.95 }}
                className="flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-[#457B9D] bg-[#19192C] py-8 transition-colors cursor-pointer"
              >
                <motion.div
                  animate={{
                    y: [0, -8, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    repeatDelay: 1,
                    delay: 0.5,
                  }}
                >
                  <Presentation className="text-[#A8DADC] w-12 h-12" />
                </motion.div>
                <span className="font-bold text-[#F1FAEE] text-lg">Teacher</span>
              </motion.div>
            </Link>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.4 }}
          className="flex w-full flex-col gap-4"
        >
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button 
              className="w-full h-12 bg-[#E63946] hover:bg-[#E63946]/90 text-white text-base font-bold rounded-full"
              size="lg"
            >
              Create Account
            </Button>
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="text-sm text-[#A8DADC]"
          >
            Already have an account?{' '}
            <Link 
              href="/login" 
              className="font-bold text-[#A8DADC] hover:text-[#F1FAEE] hover:underline transition-colors"
            >
              Log In
            </Link>
          </motion.p>
        </motion.div>
      </motion.div>

      {/* Floating Elements Animation */}
      <motion.div
        className="absolute top-20 left-10 w-4 h-4 rounded-full bg-[#A8DADC]/30"
        animate={{
          y: [0, -20, 0],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute bottom-40 right-10 w-6 h-6 rounded-full bg-[#E63946]/20"
        animate={{
          y: [0, 20, 0],
          opacity: [0.2, 0.5, 0.2],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1,
        }}
      />
    </PageTransition>
  );
}
