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
import { Video, MapPin, Clock, CheckCircle, XCircle, Music2, Calendar, Plus, MessageCircle, Users } from 'lucide-react';
import Link from 'next/link';

type TabType = 'dashboard' | 'schedule' | 'messages' | 'students';

export default function TeacherDashboard() {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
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

  // Dashboard Content Component
  const DashboardContent = () => {
    return (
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
    );
  };

  // Schedule Content Component
  const ScheduleContent = () => {
    const upcomingClasses = [
      { date: 'Nov 7', time: '10:00 AM', student: 'Alex P.', subject: 'Piano' },
      { date: 'Nov 7', time: '01:30 PM', student: 'Michael B.', subject: 'Guitar' },
      { date: 'Nov 7', time: '04:00 PM', student: 'Chloe T.', subject: 'Piano' },
      { date: 'Nov 8', time: '10:00 AM', student: 'James L.', subject: 'Piano Intermediate' },
    ];

    return (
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
    );
  };

  // Messages Content Component
  const MessagesContent = () => {
    const [conversations, setConversations] = useState<any[]>([]);
    const [messagesLoading, setMessagesLoading] = useState(true);

    useEffect(() => {
      Promise.all([
        fetch('/api/messages?userId=user_2').then(r => r.json()),
        fetch('/api/users').then(r => r.json())
      ]).then(([messages, users]) => {
        const chatMap = new Map();
        
        messages.forEach((msg: any) => {
          if (!chatMap.has(msg.chatId)) {
            chatMap.set(msg.chatId, []);
          }
          chatMap.get(msg.chatId).push(msg);
        });

        const convos = Array.from(chatMap.entries()).map(([chatId, msgs]: any) => {
          const sortedMsgs = msgs.sort((a: any, b: any) => 
            new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
          );
          const lastMsg = sortedMsgs[0];
          const unreadCount = msgs.filter((m: any) => !m.isRead && m.receiverId === 'user_2').length;
          
          const otherUserId = lastMsg.senderId === 'user_2' ? lastMsg.receiverId : lastMsg.senderId;
          const otherUser = users.find((u: any) => u.id === otherUserId);
          
          return {
            chatId,
            otherUser,
            lastMessage: lastMsg,
            unreadCount,
            timestamp: lastMsg.timestamp
          };
        });

        convos.sort((a, b) => 
          new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
        );

        setConversations(convos);
        setMessagesLoading(false);
      });
    }, []);

    if (messagesLoading) {
      return (
        <div className="flex h-64 items-center justify-center">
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
      <div className="px-4 pt-5">
        <h2 className="text-[#F1FAEE] text-[22px] font-bold mb-4">Messages</h2>

        {conversations.length === 0 ? (
          <div className="text-center py-12">
            <MessageCircle className="w-16 h-16 text-[#A8DADC]/30 mx-auto mb-4" />
            <p className="text-[#A8DADC] text-lg">No messages yet</p>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {conversations.map((convo, index) => (
              <AnimatedCard key={convo.chatId} delay={0.1 + index * 0.05} className="bg-[#19192C] border-0">
                <Link href={`/teacher/chat/${convo.chatId}`}>
                  <motion.div
                    whileHover={{ x: 4 }}
                    className="flex items-center gap-4 min-h-[80px] p-4"
                  >
                    <Avatar className="h-14 w-14">
                      <AvatarImage src={convo.otherUser?.profilePhotoUrl} />
                      <AvatarFallback className="bg-[#457B9D] text-white">
                        {convo.otherUser?.name?.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    
                    <div className="flex-grow">
                      <p className="text-[#F1FAEE] font-bold">{convo.otherUser?.name}</p>
                      <p className="text-[#A8DADC] text-sm line-clamp-1">
                        {convo.lastMessage.text || 'Attachment'}
                      </p>
                    </div>

                    {convo.unreadCount > 0 && (
                      <Badge className="bg-[#E63946] text-white border-0">
                        {convo.unreadCount}
                      </Badge>
                    )}
                  </motion.div>
                </Link>
              </AnimatedCard>
            ))}
          </div>
        )}
      </div>
    );
  };

  // Students Content Component
  const StudentsContent = () => {
    const [students, setStudents] = useState<any[]>([]);
    const [studentsLoading, setStudentsLoading] = useState(true);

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
        setStudentsLoading(false);
      });
    }, []);

    if (studentsLoading) {
      return (
        <div className="flex h-64 items-center justify-center">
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
    );
  };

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
    <PageTransition className="flex min-h-screen flex-col bg-[#101022]">
      <Header userName="Sarah" userPhoto="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200" />

      {/* Tab Content */}
      <div className="flex-1 pb-24">
        {activeTab === 'dashboard' && <DashboardContent />}
        {activeTab === 'schedule' && <ScheduleContent />}
        {activeTab === 'messages' && <MessagesContent />}
        {activeTab === 'students' && <StudentsContent />}
      </div>

      {/* Custom Bottom Navigation with Tabs */}
      <div className="fixed bottom-0 left-0 right-0 bg-[#19192C] border-t border-[#457B9D]/20 h-20 z-50">
        <div className="flex items-center justify-around h-full px-2 relative">
          {/* Animated Tab Indicator */}
          <motion.div
            layoutId="activeTabTeacher"
            className="absolute top-0 left-0 h-1 bg-[#E63946]"
            style={{
              width: '25%',
              left: activeTab === 'dashboard' ? '0%' : 
                    activeTab === 'schedule' ? '25%' : 
                    activeTab === 'messages' ? '50%' : '75%'
            }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
          />

          {/* Dashboard Tab */}
          <motion.button
            onClick={() => setActiveTab('dashboard')}
            className={`flex flex-col items-center justify-center flex-1 h-full gap-1 transition-colors ${
              activeTab === 'dashboard' ? 'text-[#E63946]' : 'text-[#A8DADC]'
            }`}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              animate={{ scale: activeTab === 'dashboard' ? 1.1 : 1 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
              </svg>
            </motion.div>
            <span className="text-xs font-medium">Dashboard</span>
          </motion.button>

          {/* Schedule Tab */}
          <motion.button
            onClick={() => setActiveTab('schedule')}
            className={`flex flex-col items-center justify-center flex-1 h-full gap-1 transition-colors ${
              activeTab === 'schedule' ? 'text-[#E63946]' : 'text-[#A8DADC]'
            }`}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              animate={{ scale: activeTab === 'schedule' ? 1.1 : 1 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <Calendar className="w-6 h-6" />
            </motion.div>
            <span className="text-xs font-medium">Schedule</span>
          </motion.button>

          {/* Messages Tab */}
          <motion.button
            onClick={() => setActiveTab('messages')}
            className={`flex flex-col items-center justify-center flex-1 h-full gap-1 transition-colors relative ${
              activeTab === 'messages' ? 'text-[#E63946]' : 'text-[#A8DADC]'
            }`}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              animate={{ scale: activeTab === 'messages' ? 1.1 : 1 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="relative"
            >
              <MessageCircle className="w-6 h-6" />
              {messages.length > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 bg-[#E63946] text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center"
                >
                  {messages.length}
                </motion.span>
              )}
            </motion.div>
            <span className="text-xs font-medium">Messages</span>
          </motion.button>

          {/* Students Tab */}
          <motion.button
            onClick={() => setActiveTab('students')}
            className={`flex flex-col items-center justify-center flex-1 h-full gap-1 transition-colors ${
              activeTab === 'students' ? 'text-[#E63946]' : 'text-[#A8DADC]'
            }`}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              animate={{ scale: activeTab === 'students' ? 1.1 : 1 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <Users className="w-6 h-6" />
            </motion.div>
            <span className="text-xs font-medium">Students</span>
          </motion.button>
        </div>
      </div>
    </PageTransition>
  );
}
