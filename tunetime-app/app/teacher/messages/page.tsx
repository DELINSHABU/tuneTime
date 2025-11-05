'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Header } from '@/components/shared/Header';
import { BottomNav } from '@/components/shared/BottomNav';
import { PageTransition } from '@/components/animations/PageTransition';
import { AnimatedCard } from '@/components/animations/AnimatedCard';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { MessageCircle, FileText, Music2 } from 'lucide-react';
import Link from 'next/link';

export default function TeacherMessagesPage() {
  const [conversations, setConversations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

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

      <BottomNav role="teacher" />
    </PageTransition>
  );
}
