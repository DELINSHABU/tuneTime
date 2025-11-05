'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Header } from '@/components/shared/Header';
import { BottomNav } from '@/components/shared/BottomNav';
import { PageTransition } from '@/components/animations/PageTransition';
import { AnimatedCard } from '@/components/animations/AnimatedCard';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MessageCircle, Music2, Users } from 'lucide-react';

export default function StudentsPage() {
  const [students, setStudents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch('/api/bookings?teacherId=user_2').then(r => r.json()),
      fetch('/api/users').then(r => r.json())
    ]).then(([bookings, users]) => {
      const studentIds = [...new Set(bookings.map((b: any) => b.studentId))];
      const studentList = studentIds.map(id => {
        const user = users.find((u: any) => u.id === id);
        const studentBookings = bookings.filter((b: any) => b.studentId === id);
        return {
          ...user,
          totalClasses: studentBookings.length,
          upcomingClasses: studentBookings.filter((b: any) => 
            new Date(b.classTime) > new Date()
          ).length
        };
      });

      setStudents(studentList);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#101022]">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        >
          <Music2 className="w-12 h-12 text-[#A8DADC]" />
        </motion.div>
      </div>
    );
  }

  return (
    <PageTransition className="flex min-h-screen flex-col bg-[#101022] pb-24">
      <Header userName="Sarah" />

      <div className="px-4 pt-5">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-[#F1FAEE] text-[22px] font-bold">My Students</h2>
          <div className="flex items-center gap-2 text-[#A8DADC]">
            <Users className="w-5 h-5" />
            <span className="font-semibold">{students.length}</span>
          </div>
        </div>

        {students.length === 0 ? (
          <div className="text-center py-12">
            <Users className="w-16 h-16 text-[#A8DADC]/30 mx-auto mb-4" />
            <p className="text-[#A8DADC] text-lg">No students yet</p>
          </div>
        ) : (
          <div className="space-y-3">
            {students.map((student, index) => (
              <AnimatedCard
                key={student.id}
                delay={index * 0.05}
                className="bg-[#19192C] border-0"
              >
                <div className="p-4">
                  <div className="flex items-center gap-4 mb-3">
                    <Avatar className="w-14 h-14 border-2 border-[#A8DADC]/30">
                      <AvatarImage src={student.profilePhotoUrl} />
                      <AvatarFallback className="bg-[#457B9D] text-white">
                        {student.name?.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    
                    <div className="flex-grow">
                      <h3 className="text-[#F1FAEE] font-bold text-lg">
                        {student.name}
                      </h3>
                      <div className="flex gap-2 mt-1">
                        <Badge variant="outline" className="border-[#457B9D]/30 text-[#A8DADC] text-xs">
                          {student.totalClasses} total classes
                        </Badge>
                        {student.upcomingClasses > 0 && (
                          <Badge className="bg-[#E63946] text-white border-0 text-xs">
                            {student.upcomingClasses} upcoming
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex-1"
                    >
                      <Button variant="outline" className="w-full border-[#457B9D]/30 text-[#A8DADC]">
                        View Profile
                      </Button>
                    </motion.div>
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex-1"
                    >
                      <Button className="w-full bg-[#E63946] hover:bg-[#E63946]/90">
                        <MessageCircle className="w-4 h-4 mr-2" />
                        Message
                      </Button>
                    </motion.div>
                  </div>
                </div>
              </AnimatedCard>
            ))}
          </div>
        )}
      </div>

      <BottomNav role="teacher" />
    </PageTransition>
  );
}
