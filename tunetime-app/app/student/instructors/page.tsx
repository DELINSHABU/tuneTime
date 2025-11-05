'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Header } from '@/components/shared/Header';
import { BottomNav } from '@/components/shared/BottomNav';
import { PageTransition } from '@/components/animations/PageTransition';
import { AnimatedCard } from '@/components/animations/AnimatedCard';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, Star, MapPin, Guitar, Music2 } from 'lucide-react';
import Link from 'next/link';

export default function InstructorsPage() {
  const [teachers, setTeachers] = useState<any[]>([]);
  const [filteredTeachers, setFilteredTeachers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedInstrument, setSelectedInstrument] = useState('all');

  useEffect(() => {
    fetch('/api/users?role=teacher')
      .then(res => res.json())
      .then(data => {
        const verified = data.filter((t: any) => t.isVerified);
        setTeachers(verified);
        setFilteredTeachers(verified);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    let filtered = teachers;
    
    if (searchTerm) {
      filtered = filtered.filter(t => 
        t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.bio?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    if (selectedInstrument !== 'all') {
      filtered = filtered.filter(t => 
        t.instruments?.includes(selectedInstrument)
      );
    }
    
    setFilteredTeachers(filtered);
  }, [searchTerm, selectedInstrument, teachers]);

  const instruments = ['all', 'piano', 'guitar', 'jazz'];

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
      <Header userName="Alex" userPhoto="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200" />

      <div className="px-4 pt-5">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="text-[#F1FAEE] text-[22px] font-bold mb-4"
        >
          Find Your Instructor
        </motion.h2>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.4 }}
          className="relative mb-4"
        >
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#A8DADC]" />
          <Input
            placeholder="Search instructors..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-[#19192C] border-[#457B9D]/30 text-[#F1FAEE] placeholder:text-[#A8DADC]/60"
          />
        </motion.div>

        {/* Instrument Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="flex gap-2 mb-6 overflow-x-auto pb-2"
        >
          {instruments.map((instrument, index) => (
            <motion.button
              key={instrument}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.05 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedInstrument(instrument)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                selectedInstrument === instrument
                  ? 'bg-[#E63946] text-white'
                  : 'bg-[#19192C] text-[#A8DADC] border border-[#457B9D]/30'
              }`}
            >
              {instrument.charAt(0).toUpperCase() + instrument.slice(1)}
            </motion.button>
          ))}
        </motion.div>

        {/* Teachers List */}
        {filteredTeachers.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <Music2 className="w-16 h-16 text-[#A8DADC]/30 mx-auto mb-4" />
            <p className="text-[#A8DADC] text-lg">No instructors found</p>
          </motion.div>
        ) : (
          <div className="grid gap-4">
            {filteredTeachers.map((teacher, index) => (
              <AnimatedCard
                key={teacher.id}
                delay={0.4 + index * 0.1}
                className="bg-[#19192C] border-0 overflow-hidden"
              >
                <Link href={`/student/teacher-profile/${teacher.id}`}>
                  <motion.div
                    whileHover={{ x: 4 }}
                    className="p-4 flex items-start gap-4"
                  >
                    <Avatar className="w-16 h-16 border-2 border-[#A8DADC]/30">
                      <AvatarImage src={teacher.profilePhotoUrl} alt={teacher.name} />
                      <AvatarFallback className="bg-[#457B9D] text-white">
                        {teacher.name.split(' ').map((n: string) => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    
                    <div className="flex-grow min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h3 className="text-[#F1FAEE] font-bold text-lg">
                          {teacher.name}
                        </h3>
                        {teacher.rating && (
                          <div className="flex items-center gap-1 flex-shrink-0">
                            <Star className="w-4 h-4 text-[#E63946] fill-[#E63946]" />
                            <span className="text-[#F1FAEE] text-sm font-semibold">
                              {teacher.rating}
                            </span>
                          </div>
                        )}
                      </div>
                      
                      <p className="text-[#A8DADC] text-sm mb-2 line-clamp-2">
                        {teacher.bio}
                      </p>
                      
                      <div className="flex flex-wrap gap-2 mb-2">
                        {teacher.instruments?.map((instrument: string) => (
                          <Badge
                            key={instrument}
                            variant="secondary"
                            className="bg-[#457B9D]/20 text-[#A8DADC] border-0"
                          >
                            {instrument}
                          </Badge>
                        ))}
                      </div>
                      
                      {teacher.experience && (
                        <p className="text-[#A8DADC]/80 text-xs">
                          {teacher.experience} experience
                        </p>
                      )}
                    </div>
                  </motion.div>
                </Link>
              </AnimatedCard>
            ))}
          </div>
        )}
      </div>

      <BottomNav role="student" />
    </PageTransition>
  );
}
