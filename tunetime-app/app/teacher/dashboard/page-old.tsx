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
import { Video, MapPin, Clock, CheckCircle, XCircle, Music2 } from 'lucide-react';

export default function TeacherDashboard() {
  const [schedule, setSchedule] = useState<any[]>([]);
  const [bookingRequests, setBookingRequests] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch('/api/bookings?teacherId=user_2&status=confirmed').then(r => r.json()),
      fetch('/api/bookings?teacherId=user_2&status=pending').then(r => r.json()),
      fetch('/api/messages?userId=user_2').then(r => r.json()),
      fetch('/api/users').then(r => r.json()),
      fetch('/api/classes').then(r => r.json())
    ]).then(([confirmedBookings, pendingBookings, msgs, users, classes]) => {
      // Filter today's schedule
      const today = new Date().toISOString().split('T')[0];
      const todaySchedule = confirmedBookings
        .filter((b: any) => b.classTime.startsWith(today))
        .map((b: any) => ({
          ...b,
          student: users.find((u: any) => u.id === b.studentId),
          class: classes.find((c: any) => c.id === b.classId)
        }));

      setSchedule(todaySchedule);

      // Map booking requests with student info
      const requests = pendingBookings.map((b: any) => ({
        ...b,
        student: users.find((u: any) => u.id === b.studentId),
        class: classes.find((c: any) => c.id === b.classId)
      }));

      setBookingRequests(requests);

      // Get unread messages
      const unread = msgs.filter((m: any) => !m.isRead && m.receiverId === 'user_2');
      setMessages(unread);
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
      <Header userName="Sarah" userPhoto="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200" />

      <div className="px-4 pt-5">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-[#F1FAEE] text-[22px] font-bold mb-4"
        >
          Your Schedule Today
        </motion.h2>

        {schedule.length === 0 ? (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[#A8DADC] text-center py-8"
          >
            No classes scheduled for today
          </motion.p>
        ) : (
          <div className="flex overflow-x-auto gap-4 mb-6 pb-4">
            {schedule.map((booking, index) => (
              <motion.div
                key={booking.id}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + index * 0.05 }}
                whileHover={{ y: -4 }}
                className="flex-shrink-0 w-60"
              >
                <div className="bg-[#19192C] rounded-xl p-4 space-y-3">
                  <h3 className="text-[#F1FAEE] font-bold">
                    {booking.student?.name} - {booking.class?.instrument}
                  </h3>
                  <p className="text-[#A8DADC] text-sm">
                    {new Date(booking.classTime).toLocaleTimeString([], { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </p>
                  <div className="flex items-center gap-2 text-[#A8DADC] text-sm">
                    <Video className="w-4 h-4" />
                    <span>Online Session</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="text-[#F1FAEE] text-[22px] font-bold mb-4"
        >
          Booking Requests
        </motion.h2>

        {bookingRequests.length === 0 ? (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-[#A8DADC] text-center py-8"
          >
            No pending requests
          </motion.p>
        ) : (
          <div className="space-y-3 mb-6">
            {bookingRequests.map((request, index) => (
              <AnimatedCard
                key={request.id}
                delay={0.3 + index * 0.05}
                className="bg-[#19192C] border-0"
              >
                <div className="p-4 space-y-4">
                  <div className="flex items-start gap-4">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={request.student?.profilePhotoUrl} />
                      <AvatarFallback className="bg-[#457B9D]">
                        {request.student?.name?.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-grow">
                      <p className="text-[#F1FAEE] font-bold">
                        {request.student?.name}
                      </p>
                      <p className="text-[#A8DADC] text-sm">
                        {request.class?.title}, {request.class?.duration} min
                      </p>
                      <p className="text-[#A8DADC] text-sm">
                        Requested: {new Date(request.classTime).toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex-1"
                    >
                      <Button className="w-full bg-[#A8DADC] text-[#1D3557] hover:bg-[#A8DADC]/90">
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Accept
                      </Button>
                    </motion.div>
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex-1"
                    >
                      <Button variant="outline" className="w-full border-[#457B9D]/30 text-[#F1FAEE]">
                        <XCircle className="w-4 h-4 mr-2" />
                        Decline
                      </Button>
                    </motion.div>
                  </div>
                </div>
              </AnimatedCard>
            ))}
          </div>
        )}

        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="text-[#F1FAEE] text-[22px] font-bold mb-4"
        >
          Unread Messages
        </motion.h2>

        {messages.length === 0 ? (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-[#A8DADC] text-center py-8"
          >
            No unread messages
          </motion.p>
        ) : (
          <div className="space-y-2">
            {messages.slice(0, 3).map((msg, index) => (
              <AnimatedCard
                key={msg.id}
                delay={0.5 + index * 0.05}
                className="bg-[#19192C] border-0"
              >
                <div className="p-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-10 h-10" />
                    <div>
                      <p className="text-[#F1FAEE] font-medium text-sm">From Student</p>
                      <p className="text-[#A8DADC] text-sm line-clamp-1">{msg.text}</p>
                    </div>
                  </div>
                  <Badge className="bg-[#E63946] text-white border-0">New</Badge>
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
