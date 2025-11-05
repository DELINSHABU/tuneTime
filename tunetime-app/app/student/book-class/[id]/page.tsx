'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { use } from 'react';
import { Header } from '@/components/shared/Header';
import { BottomNav } from '@/components/shared/BottomNav';
import { PageTransition } from '@/components/animations/PageTransition';
import { AnimatedCard } from '@/components/animations/AnimatedCard';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Clock, Calendar, DollarSign, ArrowLeft, Music2, Check } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function BookClassPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const resolvedParams = use(params);
  const [classItem, setClassItem] = useState<any>(null);
  const [teacher, setTeacher] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [booking, setBooking] = useState(false);

  // Generate available dates (next 7 days)
  const getAvailableDates = () => {
    const dates = [];
    for (let i = 1; i <= 7; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      dates.push(date);
    }
    return dates;
  };

  // Available time slots
  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM',
    '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM',
    '05:00 PM', '06:00 PM', '07:00 PM'
  ];

  useEffect(() => {
    fetch(`/api/classes?id=${resolvedParams.id}`)
      .then(r => r.json())
      .then(classData => {
        setClassItem(classData);
        if (classData) {
          return fetch(`/api/users?id=${classData.teacherId}`);
        }
      })
      .then(r => r?.json())
      .then(teacherData => {
        setTeacher(teacherData);
        setLoading(false);
      });
  }, [resolvedParams.id]);

  const handleBooking = async () => {
    if (!selectedDate || !selectedTime) return;
    
    setBooking(true);
    // Simulate booking API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setBooking(false);
    
    // Show success and navigate
    alert('Class booked successfully!');
    router.push('/student/dashboard');
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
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

  if (!classItem) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#101022]">
        <p className="text-[#A8DADC]">Class not found</p>
      </div>
    );
  }

  return (
    <PageTransition className="flex min-h-screen flex-col bg-[#101022] pb-24">
      <div className="sticky top-0 z-10 bg-[#101022] p-4">
        <Link href={`/student/teacher-profile/${teacher?.id}`}>
          <motion.button
            whileHover={{ scale: 1.05, x: -4 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 text-[#A8DADC] hover:text-[#F1FAEE] transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back</span>
          </motion.button>
        </Link>
      </div>

      <div className="px-4">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-[#F1FAEE] text-2xl font-bold mb-6"
        >
          Book Your Class
        </motion.h2>

        {/* Class Info Card */}
        <AnimatedCard delay={0.1} hover={false} className="bg-[#19192C] border-0 mb-6">
          <div className="p-4">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="text-[#F1FAEE] font-bold text-xl mb-1">
                  {classItem.title}
                </h3>
                <p className="text-[#A8DADC] text-sm">
                  with {teacher?.name}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[#E63946] font-bold text-2xl">
                  {classItem.price === 0 ? 'Free' : `$${classItem.price}`}
                </p>
              </div>
            </div>

            <p className="text-[#A8DADC] text-sm mb-3">
              {classItem.description}
            </p>

            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-1 text-[#A8DADC]">
                <Clock className="w-4 h-4" />
                <span>{classItem.duration} minutes</span>
              </div>
              <Badge className="bg-[#457B9D]/20 text-[#A8DADC] border-0">
                {classItem.level}
              </Badge>
            </div>
          </div>
        </AnimatedCard>

        {/* Date Selection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-6"
        >
          <h3 className="text-[#F1FAEE] font-bold text-lg mb-3">Select Date</h3>
          <div className="grid grid-cols-2 gap-3">
            {getAvailableDates().map((date, index) => {
              const dateStr = date.toISOString().split('T')[0];
              const isSelected = selectedDate === dateStr;
              
              return (
                <motion.button
                  key={dateStr}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + index * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedDate(dateStr)}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    isSelected
                      ? 'bg-[#E63946] border-[#E63946] text-white'
                      : 'bg-[#19192C] border-[#457B9D]/30 text-[#A8DADC]'
                  }`}
                >
                  <div className="flex items-center justify-center gap-2">
                    <Calendar className="w-5 h-5" />
                    <span className="font-medium">{formatDate(date)}</span>
                  </div>
                  {isSelected && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 500 }}
                      className="mt-2"
                    >
                      <Check className="w-5 h-5 mx-auto" />
                    </motion.div>
                  )}
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Time Selection */}
        {selectedDate && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <h3 className="text-[#F1FAEE] font-bold text-lg mb-3">Select Time</h3>
            <div className="grid grid-cols-3 gap-3">
              {timeSlots.map((time, index) => {
                const isSelected = selectedTime === time;
                
                return (
                  <motion.button
                    key={time}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.03 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedTime(time)}
                    className={`p-3 rounded-lg border-2 text-sm font-medium transition-all ${
                      isSelected
                        ? 'bg-[#E63946] border-[#E63946] text-white'
                        : 'bg-[#19192C] border-[#457B9D]/30 text-[#A8DADC]'
                    }`}
                  >
                    {time}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Book Button */}
        {selectedDate && selectedTime && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="sticky bottom-24 pb-4"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                onClick={handleBooking}
                disabled={booking}
                className="w-full h-14 bg-[#E63946] hover:bg-[#E63946]/90 text-white text-lg font-bold"
              >
                {booking ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  >
                    <Music2 className="w-6 h-6" />
                  </motion.div>
                ) : (
                  `Book for ${selectedDate} at ${selectedTime}`
                )}
              </Button>
            </motion.div>
          </motion.div>
        )}
      </div>

      <BottomNav role="student" />
    </PageTransition>
  );
}
