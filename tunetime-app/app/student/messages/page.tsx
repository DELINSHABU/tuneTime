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

export default function MessagesPage() {
  const [conversations, setConversations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch messages for student user_1
    Promise.all([
      fetch('/api/messages?userId=user_1').then(r => r.json()),
      fetch('/api/users').then(r => r.json())
    ]).then(([messages, users]) => {
      // Group messages by chat and get last message
      const chatMap = new Map();
      
      messages.forEach((msg: any) => {
        if (!chatMap.has(msg.chatId)) {
          chatMap.set(msg.chatId, []);
        }
        chatMap.get(msg.chatId).push(msg);
      });

      // Create conversation list
      const convos = Array.from(chatMap.entries()).map(([chatId, msgs]: any) => {
        const sortedMsgs = msgs.sort((a: any, b: any) => 
          new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
        );
        const lastMsg = sortedMsgs[0];
        const unreadCount = msgs.filter((m: any) => !m.isRead && m.receiverId === 'user_1').length;
        
        // Get the other user
        const otherUserId = lastMsg.senderId === 'user_1' ? lastMsg.receiverId : lastMsg.senderId;
        const otherUser = users.find((u: any) => u.id === otherUserId);
        
        return {
          chatId,
          otherUser,
          lastMessage: lastMsg,
          unreadCount,
          timestamp: lastMsg.timestamp
        };
      });

      // Sort by most recent
      convos.sort((a, b) => 
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      );

      setConversations(convos);
      setLoading(false);
    });
  }, []);

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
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
    <PageTransition className="flex min-h-screen flex-col bg-[#101022] pb-24">
      <Header userName="Alex" userPhoto="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200" />

      <div className="px-4 pt-5">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="text-[#F1FAEE] text-[22px] font-bold mb-4"
        >
          Messages
        </motion.h2>

        {conversations.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <MessageCircle className="w-16 h-16 text-[#A8DADC]/30 mx-auto mb-4" />
            <p className="text-[#A8DADC] text-lg">No messages yet</p>
            <p className="text-[#A8DADC]/60 text-sm mt-2">
              Start a conversation with your instructors
            </p>
          </motion.div>
        ) : (
          <div className="flex flex-col gap-2">
            {conversations.map((convo, index) => (
              <AnimatedCard
                key={convo.chatId}
                delay={0.1 + index * 0.05}
                className="bg-[#19192C] border-0 overflow-hidden"
              >
                <Link href={`/student/chat/${convo.chatId}`}>
                  <motion.div
                    whileHover={{ x: 4 }}
                    className="flex items-center gap-4 min-h-[80px] p-4 justify-between"
                  >
                    <div className="flex items-center gap-4 flex-grow min-w-0">
                      <div className="relative">
                        <Avatar className="h-14 w-14 border-2 border-[#A8DADC]/30">
                          <AvatarImage 
                            src={convo.otherUser?.profilePhotoUrl} 
                            alt={convo.otherUser?.name} 
                          />
                          <AvatarFallback className="bg-[#457B9D] text-white">
                            {convo.otherUser?.name?.split(' ').map((n: string) => n[0]).join('') || '?'}
                          </AvatarFallback>
                        </Avatar>
                        {convo.unreadCount > 0 && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: 'spring', stiffness: 500, delay: 0.2 + index * 0.05 }}
                            className="absolute -top-1 -right-1"
                          >
                            <Badge className="h-5 w-5 p-0 flex items-center justify-center text-xs bg-[#E63946] border-0">
                              {convo.unreadCount}
                            </Badge>
                          </motion.div>
                        )}
                      </div>
                      
                      <div className="flex flex-col justify-center flex-grow min-w-0">
                        <p className="text-[#F1FAEE] text-base font-bold line-clamp-1">
                          {convo.otherUser?.name || 'Unknown'}
                        </p>
                        <div className="flex items-center gap-2">
                          {convo.lastMessage.fileUrl && (
                            <FileText className="w-4 h-4 text-[#A8DADC] flex-shrink-0" />
                          )}
                          <p className="text-[#A8DADC] text-sm line-clamp-1">
                            {convo.lastMessage.text || 
                              (convo.lastMessage.fileUrl ? convo.lastMessage.fileName : 'Attachment')
                            }
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex flex-col items-end justify-center shrink-0">
                      <p className="text-[#A8DADC]/80 text-xs whitespace-nowrap">
                        {formatTime(convo.lastMessage.timestamp)}
                      </p>
                      {convo.unreadCount > 0 && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ 
                            type: 'spring', 
                            stiffness: 500, 
                            delay: 0.3 + index * 0.05 
                          }}
                          className="h-2 w-2 rounded-full bg-[#E63946] mt-2"
                        />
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
