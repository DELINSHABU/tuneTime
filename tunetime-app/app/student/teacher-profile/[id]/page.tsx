'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { use } from 'react';
import { Header } from '@/components/shared/Header';
import { BottomNav } from '@/components/shared/BottomNav';
import { PageTransition } from '@/components/animations/PageTransition';
import { AnimatedCard } from '@/components/animations/AnimatedCard';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, Clock, DollarSign, Award, ArrowLeft, Music2 } from 'lucide-react';
import Link from 'next/link';

export default function TeacherProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const [teacher, setTeacher] = useState<any>(null);
  const [classes, setClasses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch(`/api/users?id=${resolvedParams.id}`).then(r => r.json()),
      fetch(`/api/classes?teacherId=${resolvedParams.id}`).then(r => r.json())
    ]).then(([teacherData, classesData]) => {
      setTeacher(teacherData);
      setClasses(classesData);
      setLoading(false);
    });
  }, [resolvedParams.id]);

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

  if (!teacher) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#101022]">
        <p className="text-[#A8DADC]">Teacher not found</p>
      </div>
    );
  }

  return (
    <PageTransition className="flex min-h-screen flex-col bg-[#101022] pb-24">
      {/* Back Button Header */}
      <div className="sticky top-0 z-10 bg-[#101022] p-4">
        <Link href="/student/instructors">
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

      <BottomNav role="student" />
    </PageTransition>
  );
}
