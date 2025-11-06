'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Header } from '@/components/shared/Header';
import { PageTransition } from '@/components/animations/PageTransition';
import { AnimatedCard } from '@/components/animations/AnimatedCard';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Home, Users, MessageCircle, Folder, FileText, Video, Download, Search, Star, Music2, ArrowLeft, Clock, DollarSign, Award, Send } from 'lucide-react';
import Link from 'next/link';
import { StudentProfile } from '@/components/student/StudentProfile';

export default function StudentDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [practiceData] = useState([60, 85, 40, 95, 0, 0, 0]);
  const [currentStreak] = useState(4);
  const [selectedTeacherId, setSelectedTeacherId] = useState<string | null>(null);
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);
  const [showProfile, setShowProfile] = useState(false);

  // Dashboard Section
  const DashboardContent = () => (
    <div className="space-y-6">
      <div className="px-4 pt-5 pb-3">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-[#F1FAEE] text-[22px] font-bold pb-3"
        >
          Your Progress
        </motion.h2>

        <AnimatedCard delay={0.1} hover={false} className="bg-[#19192C] border-0 shadow-sm p-4">
          <div className="flex justify-between items-center mb-4">
            <p className="text-base font-bold text-[#F1FAEE]">Practice Streak</p>
            <div className="flex items-center gap-1 text-[#A8DADC] text-sm">
              <span>This week</span>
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
                      index === 3 ? 'bg-[#E63946]' : 'bg-[#A8DADC]'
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
            <motion.div whileHover={{ scale: 1.05 }} className="bg-[#101022] p-3 rounded-lg">
              <p className="text-xl font-bold text-[#F1FAEE]">{currentStreak} days</p>
              <p className="text-sm text-[#A8DADC]">Current Streak</p>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} className="bg-[#101022] p-3 rounded-lg">
              <p className="text-xl font-bold text-[#F1FAEE]">12 hours</p>
              <p className="text-sm text-[#A8DADC]">Total Practice</p>
            </motion.div>
          </div>
        </AnimatedCard>
      </div>

      <div>
        <h2 className="text-[#F1FAEE] text-[22px] font-bold px-4 pb-3">Your Next Class</h2>
        <div className="flex overflow-x-auto px-4 gap-4 pb-4">
          {[
            { teacher: 'Sarah J.', title: 'Piano', time: 'Tomorrow at 4:00 PM', image: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=800' },
            { teacher: 'David L.', title: 'Guitar - Level 2', time: 'Friday at 6:30 PM', image: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=800' },
          ].map((classItem, index) => (
            <motion.div key={index} whileHover={{ y: -8 }} className="flex-shrink-0 w-64">
              <div className="rounded-xl bg-[#19192C] shadow-sm overflow-hidden">
                <div className="w-full h-36 bg-cover bg-center" style={{ backgroundImage: `url(${classItem.image})` }} />
                <div className="p-4 space-y-3">
                  <div>
                    <p className="text-[#F1FAEE] text-base font-bold">{classItem.title} with {classItem.teacher}</p>
                    <p className="text-[#A8DADC] text-sm">{classItem.time}</p>
                  </div>
                  <Button className="w-full bg-[#E63946] hover:bg-[#E63946]/90">Join Class</Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-[#F1FAEE] text-[22px] font-bold px-4 pb-3">Recent Messages</h2>
        <div className="flex flex-col px-4 gap-2">
          {[
            { name: 'Mark R.', message: 'Great job on the practice session today!', time: '2h ago', unread: true },
            { name: 'Sarah J.', message: 'Here is the sheet music we talked about.', time: '1d ago', unread: false },
          ].map((msg, index) => (
            <AnimatedCard key={index} delay={0.1 * index} className="bg-[#19192C] border-0">
              <div className="flex items-center gap-4 min-h-[72px] p-3 justify-between">
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12" />
                  <div>
                    <p className="text-[#F1FAEE] font-bold">{msg.name}</p>
                    <p className="text-[#A8DADC] text-sm">{msg.message}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[#A8DADC] text-xs">{msg.time}</p>
                  {msg.unread && <div className="h-2 w-2 rounded-full bg-[#E63946] mt-1 ml-auto" />}
                </div>
              </div>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </div>
  );

  // Instructors Section
  const InstructorsContent = () => {
    const [teachers, setTeachers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
      fetch('/api/users?role=teacher')
        .then(r => r.json())
        .then(data => {
          setTeachers(data.filter((t: any) => t.isVerified));
          setLoading(false);
        });
    }, []);

    if (loading) return <div className="flex justify-center py-12"><Music2 className="w-12 h-12 text-[#A8DADC] animate-spin" /></div>;

    return (
      <div className="px-4 pt-5">
        <h2 className="text-[#F1FAEE] text-[22px] font-bold mb-4">Find Your Instructor</h2>
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#A8DADC]" />
          <Input placeholder="Search instructors..." className="pl-10 bg-[#19192C] border-[#457B9D]/30 text-[#F1FAEE]" />
        </div>
        <div className="grid gap-4">
          {teachers.map((teacher, index) => (
            <AnimatedCard key={teacher.id} delay={index * 0.05} className="bg-[#19192C] border-0">
              <motion.div 
                className="p-4 flex items-start gap-4 cursor-pointer"
                whileHover={{ x: 4 }}
                onClick={() => setSelectedTeacherId(teacher.id)}
              >
                <Avatar className="w-16 h-16">
                  <AvatarImage src={teacher.profilePhotoUrl} />
                  <AvatarFallback className="bg-[#457B9D] text-white">{teacher.name?.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-grow">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="text-[#F1FAEE] font-bold text-lg">{teacher.name}</h3>
                    {teacher.rating && (
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-[#E63946] fill-[#E63946]" />
                        <span className="text-[#F1FAEE] text-sm font-semibold">{teacher.rating}</span>
                      </div>
                    )}
                  </div>
                  <p className="text-[#A8DADC] text-sm line-clamp-2">{teacher.bio}</p>
                  <div className="flex gap-2 mt-2">
                    {teacher.instruments?.map((inst: string) => (
                      <Badge key={inst} className="bg-[#457B9D]/20 text-[#A8DADC] border-0">{inst}</Badge>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatedCard>
          ))}
        </div>
      </div>
    );
  };

  // Messages Section
  const MessagesContent = () => (
    <div className="px-4 pt-5">
      <h2 className="text-[#F1FAEE] text-[22px] font-bold mb-4">Messages</h2>
      <div className="space-y-2">
        {[
          { id: 'chat_1', name: 'Mark R.', message: 'Great job!', time: '2h ago', unread: true },
          { id: 'chat_2', name: 'Sarah J.', message: 'Here is the sheet music', time: '1d ago', unread: false },
        ].map((convo, index) => (
          <AnimatedCard key={convo.id} delay={index * 0.05} className="bg-[#19192C] border-0">
            <motion.div 
              className="p-4 flex items-center gap-4 cursor-pointer"
              whileHover={{ x: 4 }}
              onClick={() => setSelectedChatId(convo.id)}
            >
              <Avatar className="h-14 w-14" />
              <div className="flex-grow">
                <p className="text-[#F1FAEE] font-bold">{convo.name}</p>
                <p className="text-[#A8DADC] text-sm">{convo.message}</p>
              </div>
              <div className="text-right">
                <p className="text-[#A8DADC] text-xs">{convo.time}</p>
                {convo.unread && <Badge className="bg-[#E63946] mt-1">New</Badge>}
              </div>
            </motion.div>
          </AnimatedCard>
        ))}
      </div>
    </div>
  );

  // Teacher Profile Section
  const TeacherProfileContent = () => {
    const [teacher, setTeacher] = useState<any>(null);
    const [classes, setClasses] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
      if (selectedTeacherId) {
        Promise.all([
          fetch(`/api/users?id=${selectedTeacherId}`).then(r => r.json()),
          fetch(`/api/classes?teacherId=${selectedTeacherId}`).then(r => r.json())
        ]).then(([teacherData, classesData]) => {
          setTeacher(teacherData);
          setClasses(classesData);
          setLoading(false);
        });
      }
    }, [selectedTeacherId]);

    if (loading) {
      return <div className="flex justify-center py-12"><Music2 className="w-12 h-12 text-[#A8DADC] animate-spin" /></div>;
    }

    if (!teacher) {
      return <div className="flex justify-center py-12"><p className="text-[#A8DADC]">Teacher not found</p></div>;
    }

    return (
      <div>
        {/* Back Button */}
        <div className="sticky top-0 z-10 bg-[#101022] p-4">
          <motion.button
            whileHover={{ scale: 1.05, x: -4 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelectedTeacherId(null)}
            className="flex items-center gap-2 text-[#A8DADC] hover:text-[#F1FAEE] transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back to Instructors</span>
          </motion.button>
        </div>

        <div className="px-4">
          {/* Teacher Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center text-center mb-6"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            >
              <Avatar className="w-24 h-24 border-4 border-[#A8DADC]/30 mb-4">
                <AvatarImage src={teacher.profilePhotoUrl} alt={teacher.name} />
                <AvatarFallback className="bg-[#457B9D] text-white text-2xl">
                  {teacher.name.split(' ').map((n: string) => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
            </motion.div>

            <h1 className="text-[#F1FAEE] text-2xl font-bold mb-2">
              {teacher.name}
            </h1>

            {teacher.rating && (
              <div className="flex items-center gap-2 mb-3">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3 + i * 0.05 }}
                    >
                      <Star 
                        className={`w-5 h-5 ${
                          i < Math.floor(teacher.rating) 
                            ? 'text-[#E63946] fill-[#E63946]'
                            : 'text-[#457B9D]'
                        }`}
                      />
                    </motion.div>
                  ))}
                </div>
                <span className="text-[#F1FAEE] font-semibold">{teacher.rating}</span>
              </div>
            )}

            <div className="flex flex-wrap gap-2 justify-center mb-4">
              {teacher.instruments?.map((instrument: string, index: number) => (
                <motion.div
                  key={instrument}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 + index * 0.05 }}
                >
                  <Badge className="bg-[#457B9D]/20 text-[#A8DADC] border-0 px-3 py-1">
                    {instrument}
                  </Badge>
                </motion.div>
              ))}
            </div>

            {teacher.experience && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="flex items-center gap-2 text-[#A8DADC]"
              >
                <Award className="w-5 h-5" />
                <span>{teacher.experience} of experience</span>
              </motion.div>
            )}
          </motion.div>

          {/* About Section */}
          {teacher.bio && (
            <AnimatedCard delay={0.6} hover={false} className="bg-[#19192C] border-0 mb-6">
              <div className="p-4">
                <h3 className="text-[#F1FAEE] font-bold text-lg mb-2">About</h3>
                <p className="text-[#A8DADC] leading-relaxed">{teacher.bio}</p>
              </div>
            </AnimatedCard>
          )}

          {/* Classes Section */}
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
            className="text-[#F1FAEE] text-xl font-bold mb-4"
          >
            Classes Offered
          </motion.h2>

          {classes.length === 0 ? (
            <p className="text-[#A8DADC] text-center py-8">No classes available</p>
          ) : (
            <div className="grid gap-4 mb-6">
              {classes.map((classItem, index) => (
                <AnimatedCard
                  key={classItem.id}
                  delay={0.8 + index * 0.1}
                  className="bg-[#19192C] border-0 overflow-hidden"
                >
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="text-[#F1FAEE] font-bold text-lg mb-1">
                          {classItem.title}
                        </h4>
                        {classItem.isMonthlyFree && (
                          <Badge className="bg-[#E63946] text-white border-0 mb-2">
                            Free Monthly Class
                          </Badge>
                        )}
                      </div>
                      <div className="text-right">
                        <p className="text-[#E63946] font-bold text-xl">
                          {classItem.price === 0 ? 'Free' : `$${classItem.price}`}
                        </p>
                      </div>
                    </div>

                    <p className="text-[#A8DADC] text-sm mb-3 line-clamp-2">
                      {classItem.description}
                    </p>

                    <div className="flex items-center gap-4 text-sm text-[#A8DADC] mb-3">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{classItem.duration} min</span>
                      </div>
                      <Badge variant="outline" className="border-[#457B9D]/30 text-[#A8DADC]">
                        {classItem.level}
                      </Badge>
                    </div>

                    <Link href={`/student/book-class/${classItem.id}`}>
                      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Button className="w-full bg-[#E63946] hover:bg-[#E63946]/90">
                          Book This Class
                        </Button>
                      </motion.div>
                    </Link>
                  </div>
                </AnimatedCard>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  // Chat Section
  const ChatContent = () => {
    const [messages, setMessages] = useState<any[]>([]);
    const [otherUser, setOtherUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [messageText, setMessageText] = useState('');

    useEffect(() => {
      if (selectedChatId) {
        Promise.all([
          fetch(`/api/messages?chatId=${selectedChatId}`).then(r => r.json()),
          fetch('/api/users').then(r => r.json())
        ]).then(([msgs, users]) => {
          const sortedMessages = msgs.sort((a: any, b: any) => 
            new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
          );
          
          setMessages(sortedMessages);

          if (sortedMessages.length > 0) {
            const firstMsg = sortedMessages[0];
            const otherUserId = firstMsg.senderId === 'user_1' ? firstMsg.receiverId : firstMsg.senderId;
            const teacher = users.find((u: any) => u.id === otherUserId);
            setOtherUser(teacher);
          }

          setLoading(false);
        });
      }
    }, [selectedChatId]);

    const formatTime = (timestamp: string) => {
      const date = new Date(timestamp);
      return date.toLocaleTimeString('en-US', { 
        hour: 'numeric', 
        minute: '2-digit',
        hour12: true 
      });
    };

    const handleSend = () => {
      if (!messageText.trim()) return;
      
      const newMessage = {
        id: `msg_${Date.now()}`,
        chatId: selectedChatId,
        senderId: 'user_1',
        receiverId: otherUser?.id,
        text: messageText,
        timestamp: new Date().toISOString(),
        isRead: false
      };

      setMessages([...messages, newMessage]);
      setMessageText('');
    };

    if (loading) {
      return <div className="flex justify-center py-12"><Music2 className="w-12 h-12 text-[#A8DADC] animate-spin" /></div>;
    }

    return (
      <div className="flex flex-col h-[calc(100vh-80px)]">
        {/* Chat Header */}
        <div className="sticky top-0 z-10 bg-[#101022] p-4 border-b border-[#457B9D]/20">
          <div className="flex items-center gap-3">
            <motion.button 
              whileHover={{ scale: 1.05, x: -4 }} 
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedChatId(null)}
              className="flex items-center"
            >
              <ArrowLeft className="w-6 h-6 text-[#A8DADC]" />
            </motion.button>
            
            <Avatar className="w-10 h-10 border-2 border-[#A8DADC]/30">
              <AvatarImage src={otherUser?.profilePhotoUrl} alt={otherUser?.name} />
              <AvatarFallback className="bg-[#457B9D] text-white">
                {otherUser?.name?.charAt(0) || '?'}
              </AvatarFallback>
            </Avatar>
            
            <div className="flex-grow">
              <h2 className="text-[#F1FAEE] font-bold">{otherUser?.name || 'Teacher'}</h2>
              <p className="text-[#A8DADC] text-sm">
                {otherUser?.instruments?.join(', ') || 'Music Instructor'}
              </p>
            </div>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <p className="text-[#A8DADC]">No messages yet</p>
              <p className="text-[#A8DADC]/60 text-sm mt-2">
                Start the conversation!
              </p>
            </motion.div>
          ) : (
            messages.map((msg, index) => {
              const isMe = msg.senderId === 'user_1';
              
              return (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[75%]`}>
                    {msg.fileUrl && (
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        className={`mb-2 p-3 rounded-xl ${
                          isMe 
                            ? 'bg-[#E63946]/20 border border-[#E63946]/30' 
                            : 'bg-[#19192C] border border-[#457B9D]/30'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#A8DADC]/20">
                            {msg.fileUrl.endsWith('.pdf') ? (
                              <FileText className="w-5 h-5 text-[#A8DADC]" />
                            ) : (
                              <Video className="w-5 h-5 text-[#A8DADC]" />
                            )}
                          </div>
                          <div className="flex-grow min-w-0">
                            <p className="text-[#F1FAEE] text-sm font-medium truncate">
                              {msg.fileName || 'File'}
                            </p>
                            <p className="text-[#A8DADC] text-xs">
                              {msg.fileUrl.endsWith('.pdf') ? 'PDF Document' : 'Video'}
                            </p>
                          </div>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                          >
                            <Download className="w-5 h-5 text-[#A8DADC]" />
                          </motion.button>
                        </div>
                      </motion.div>
                    )}

                    {msg.text && (
                      <div
                        className={`rounded-2xl p-3 ${
                          isMe
                            ? 'bg-[#E63946] rounded-tr-sm'
                            : 'bg-[#19192C] rounded-tl-sm'
                        }`}
                      >
                        <p className={isMe ? 'text-white' : 'text-[#F1FAEE]'}>
                          {msg.text}
                        </p>
                        <p 
                          className={`text-xs mt-1 ${
                            isMe ? 'text-white/80' : 'text-[#A8DADC]'
                          }`}
                        >
                          {formatTime(msg.timestamp)}
                        </p>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })
          )}
        </div>

        {/* Input Area */}
        <div className="p-4 bg-[#101022] border-t border-[#457B9D]/20">
          <div className="flex gap-2">
            <Input
              placeholder="Type a message..."
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              className="flex-1 bg-[#19192C] border-[#457B9D]/30 text-[#F1FAEE] placeholder:text-[#A8DADC]/60"
            />
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                onClick={handleSend}
                disabled={!messageText.trim()}
                className="bg-[#E63946] hover:bg-[#E63946]/90 disabled:opacity-50"
              >
                <Send className="w-5 h-5" />
              </Button>
            </motion.div>
          </div>
          <p className="text-[#A8DADC]/60 text-xs mt-2 text-center">
            Press Enter to send
          </p>
        </div>
      </div>
    );
  };

  // Library Section
  const LibraryContent = () => (
    <div className="px-4 pt-5">
      <h2 className="text-[#F1FAEE] text-[22px] font-bold mb-4">Library</h2>
      <div className="space-y-3">
        {[
          { name: 'Guitar Tablature.pdf', teacher: 'Mark R.', time: 'Today', icon: FileText },
          { name: 'Warm-up Exercise Video', teacher: 'Sarah J.', time: 'Yesterday', icon: Video },
        ].map((resource, index) => {
          const Icon = resource.icon;
          return (
            <AnimatedCard key={index} delay={index * 0.05} className="bg-[#19192C] border-0">
              <div className="p-4 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#A8DADC]/20">
                  <Icon className="text-[#A8DADC] w-6 h-6" />
                </div>
                <div className="flex-grow">
                  <p className="text-[#F1FAEE] font-medium">{resource.name}</p>
                  <p className="text-[#A8DADC] text-sm">Shared by {resource.teacher} - {resource.time}</p>
                </div>
                <Button variant="ghost" size="sm">
                  <Download className="w-5 h-5" />
                </Button>
              </div>
            </AnimatedCard>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="flex h-screen w-full flex-col bg-[#101022]">
      {/* Student Profile Overlay */}
      {showProfile && (
        <StudentProfile
          onClose={() => setShowProfile(false)}
          userName="Alex"
          userPhoto="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200"
          instrument="Acoustic Guitar"
        />
      )}

      {/* Fixed Header */}
      {!selectedChatId && !showProfile && (
        <div className="sticky top-0 z-40">
          <Header 
            userName="Alex" 
            userPhoto="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200" 
            hideWelcome={!!selectedTeacherId}
            onAvatarClick={() => setShowProfile(true)}
          />
        </div>
      )}

      {/* Scrollable Content Area */}
      <div className="flex-1 overflow-y-auto pb-24">
        <PageTransition>
          {selectedChatId ? (
            <ChatContent />
          ) : selectedTeacherId ? (
            <TeacherProfileContent />
          ) : (
            <>
              {activeTab === 'dashboard' && <DashboardContent />}
              {activeTab === 'instructors' && <InstructorsContent />}
              {activeTab === 'messages' && <MessagesContent />}
              {activeTab === 'library' && <LibraryContent />}
            </>
          )}
        </PageTransition>
      </div>

      {/* Fixed Bottom Navigation */}
      {!showProfile && (
      <div className="fixed bottom-0 left-0 right-0 h-20 bg-[#19192C]/90 backdrop-blur-sm border-t border-white/10 z-50">
        <div className="flex h-full items-center justify-around px-2">
          {[
            { id: 'dashboard', icon: Home, label: 'Dashboard' },
            { id: 'instructors', icon: Users, label: 'Instructors' },
            { id: 'messages', icon: MessageCircle, label: 'Messages' },
            { id: 'library', icon: Folder, label: 'Library' },
          ].map((item) => {
            // Mark as active if on that tab, OR if viewing related content
            const isActive = activeTab === item.id || 
                           (item.id === 'instructors' && selectedTeacherId) ||
                           (item.id === 'messages' && selectedChatId);
            const Icon = item.icon;

            return (
              <motion.button
                key={item.id}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  // Reset any sub-views
                  setSelectedTeacherId(null);
                  setSelectedChatId(null);
                  setActiveTab(item.id);
                }}
                className="flex flex-col items-center gap-1 px-3 py-2 relative"
              >
                <Icon
                  className={`w-6 h-6 transition-colors ${
                    isActive ? 'text-[#A8DADC]' : 'text-[#A8DADC]/60'
                  }`}
                  strokeWidth={isActive ? 2.5 : 2}
                />
                <span
                  className={`text-xs transition-all ${
                    isActive ? 'font-bold text-[#A8DADC]' : 'font-medium text-[#A8DADC]/60'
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
      )}
    </div>
  );
}
