'use client';

import { motion } from 'framer-motion';
import { Header } from '@/components/shared/Header';
import { BottomNav } from '@/components/shared/BottomNav';
import { PageTransition } from '@/components/animations/PageTransition';
import { AnimatedCard } from '@/components/animations/AnimatedCard';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, Plus } from 'lucide-react';

export default function SchedulePage() {
  const upcomingClasses = [
    { date: 'Nov 7', time: '10:00 AM', student: 'Alex P.', subject: 'Piano' },
    { date: 'Nov 7', time: '01:30 PM', student: 'Michael B.', subject: 'Guitar' },
    { date: 'Nov 7', time: '04:00 PM', student: 'Chloe T.', subject: 'Piano' },
    { date: 'Nov 8', time: '10:00 AM', student: 'James L.', subject: 'Piano Intermediate' },
  ];

  return (
    <PageTransition className="flex min-h-screen flex-col bg-[#101022] pb-24">
      <Header userName="Sarah" />

      <div className="px-4 pt-5">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-[#F1FAEE] text-[22px] font-bold">Schedule</h2>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button className="bg-[#E63946] hover:bg-[#E63946]/90">
              <Plus className="w-4 h-4 mr-2" />
              Add Slot
            </Button>
          </motion.div>
        </div>

        <div className="space-y-3">
          {upcomingClasses.map((cls, index) => (
            <AnimatedCard key={index} delay={index * 0.05} className="bg-[#19192C] border-0">
              <div className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-[#F1FAEE] font-bold">{cls.student}</p>
                  <p className="text-[#A8DADC] text-sm">{cls.subject}</p>
                  <div className="flex items-center gap-2 text-[#A8DADC] text-sm mt-1">
                    <Calendar className="w-4 h-4" />
                    <span>{cls.date}</span>
                    <Clock className="w-4 h-4 ml-2" />
                    <span>{cls.time}</span>
                  </div>
                </div>
                <Button variant="outline" className="border-[#457B9D]/30 text-[#A8DADC]">
                  View
                </Button>
              </div>
            </AnimatedCard>
          ))}
        </div>
      </div>

      <BottomNav role="teacher" />
    </PageTransition>
  );
}
