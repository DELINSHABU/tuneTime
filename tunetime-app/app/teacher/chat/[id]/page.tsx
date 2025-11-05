'use client';

import { motion } from 'framer-motion';
import { use } from 'react';
import { Header } from '@/components/shared/Header';
import { BottomNav } from '@/components/shared/BottomNav';
import { PageTransition } from '@/components/animations/PageTransition';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowLeft, Send, Paperclip, MapPin } from 'lucide-react';
import Link from 'next/link';

export default function ChatPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);

  return (
    <PageTransition className="flex flex-col h-screen bg-[#101022]">
      <div className="sticky top-0 z-10 bg-[#101022] p-4 border-b border-[#457B9D]/20">
        <div className="flex items-center gap-3">
          <Link href="/teacher/messages">
            <motion.button whileHover={{ scale: 1.05, x: -4 }} whileTap={{ scale: 0.95 }}>
              <ArrowLeft className="w-6 h-6 text-[#A8DADC]" />
            </motion.button>
          </Link>
          <div>
            <h2 className="text-[#F1FAEE] font-bold">Student Name</h2>
            <p className="text-[#A8DADC] text-sm">Online</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3 pb-32">
        {/* Messages would be loaded here */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-start"
        >
          <div className="bg-[#19192C] rounded-2xl rounded-tl-sm p-3 max-w-[75%]">
            <p className="text-[#F1FAEE]">Hi! Looking forward to our lesson today.</p>
            <p className="text-[#A8DADC] text-xs mt-1">10:30 AM</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex justify-end"
        >
          <div className="bg-[#E63946] rounded-2xl rounded-tr-sm p-3 max-w-[75%]">
            <p className="text-white">Great! See you then.</p>
            <p className="text-white/80 text-xs mt-1">10:32 AM</p>
          </div>
        </motion.div>
      </div>

      <div className="fixed bottom-20 left-0 right-0 p-4 bg-[#101022] border-t border-[#457B9D]/20">
        <div className="flex gap-2">
          <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
            <Paperclip className="w-6 h-6 text-[#A8DADC]" />
          </motion.button>
          <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
            <MapPin className="w-6 h-6 text-[#A8DADC]" />
          </motion.button>
          <Input
            placeholder="Type a message..."
            className="flex-1 bg-[#19192C] border-[#457B9D]/30 text-[#F1FAEE]"
          />
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button className="bg-[#E63946] hover:bg-[#E63946]/90">
              <Send className="w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </div>

      <BottomNav role="teacher" />
    </PageTransition>
  );
}
