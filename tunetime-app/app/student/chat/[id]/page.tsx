'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { use } from 'react';
import { BottomNav } from '@/components/shared/BottomNav';
import { PageTransition } from '@/components/animations/PageTransition';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Send, FileText, Video, Download, Music2 } from 'lucide-react';
import Link from 'next/link';

export default function StudentChatPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const [messages, setMessages] = useState<any[]>([]);
  const [otherUser, setOtherUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [messageText, setMessageText] = useState('');

  useEffect(() => {
    Promise.all([
      fetch(`/api/messages?chatId=${resolvedParams.id}`).then(r => r.json()),
      fetch('/api/users').then(r => r.json())
    ]).then(([msgs, users]) => {
      // Sort messages by timestamp
      const sortedMessages = msgs.sort((a: any, b: any) => 
        new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
      );
      
      setMessages(sortedMessages);

      // Get the other user (teacher) from chat
      if (sortedMessages.length > 0) {
        const firstMsg = sortedMessages[0];
        const otherUserId = firstMsg.senderId === 'user_1' ? firstMsg.receiverId : firstMsg.senderId;
        const teacher = users.find((u: any) => u.id === otherUserId);
        setOtherUser(teacher);
      }

      setLoading(false);
    });
  }, [resolvedParams.id]);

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
    
    // In a real app, this would send to the API
    const newMessage = {
      id: `msg_${Date.now()}`,
      chatId: resolvedParams.id,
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
    <PageTransition className="flex flex-col h-screen bg-[#101022]">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-[#101022] p-4 border-b border-[#457B9D]/20">
        <div className="flex items-center gap-3">
          <Link href="/student/messages">
            <motion.button 
              whileHover={{ scale: 1.05, x: -4 }} 
              whileTap={{ scale: 0.95 }}
              className="flex items-center"
            >
              <ArrowLeft className="w-6 h-6 text-[#A8DADC]" />
            </motion.button>
          </Link>
          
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
      <div className="flex-1 overflow-y-auto p-4 space-y-3 pb-32">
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
                <div className={`max-w-[75%] ${isMe ? 'order-2' : 'order-1'}`}>
                  {/* File attachment */}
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

                  {/* Text message */}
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

                  {/* Location if present */}
                  {msg.location && (
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="mt-2 p-3 rounded-xl bg-[#19192C] border border-[#457B9D]/30"
                    >
                      <p className="text-[#F1FAEE] text-sm font-medium mb-1">
                        📍 Class Location
                      </p>
                      <p className="text-[#A8DADC] text-sm">
                        {msg.location.address}
                      </p>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            );
          })
        )}
      </div>

      {/* Input Area */}
      <div className="fixed bottom-20 left-0 right-0 p-4 bg-[#101022] border-t border-[#457B9D]/20">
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
          Press Enter to send, Shift+Enter for new line
        </p>
      </div>

      <BottomNav role="student" />
    </PageTransition>
  );
}
