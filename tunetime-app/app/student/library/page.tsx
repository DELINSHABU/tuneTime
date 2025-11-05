'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Header } from '@/components/shared/Header';
import { BottomNav } from '@/components/shared/BottomNav';
import { PageTransition } from '@/components/animations/PageTransition';
import { AnimatedCard } from '@/components/animations/AnimatedCard';
import { Button } from '@/components/ui/button';
import { FileText, Video, Music2, Download } from 'lucide-react';

export default function LibraryPage() {
  const [resources, setResources] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/messages?userId=user_1')
      .then(r => r.json())
      .then((messages) => {
        // Treat messages with fileUrl as resources
        const files = messages.filter((m: any) => m.fileUrl).map((m: any) => ({
          id: m.id,
          fileUrl: m.fileUrl,
          fileName: m.fileName,
          from: m.senderId,
          timestamp: m.timestamp,
          type: m.fileUrl.endsWith('.pdf') ? 'pdf' : 'video',
        }));
        setResources(files);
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
      <Header userName="Alex" />

      <div className="px-4 pt-5">
        <h2 className="text-[#F1FAEE] text-[22px] font-bold mb-4">Library</h2>

        {resources.length === 0 ? (
          <div className="text-center py-12">
            <FileText className="w-16 h-16 text-[#A8DADC]/30 mx-auto mb-4" />
            <p className="text-[#A8DADC]">No resources yet</p>
          </div>
        ) : (
          <div className="grid gap-3">
            {resources.map((res, index) => (
              <AnimatedCard key={res.id} delay={index * 0.05} className="bg-[#19192C] border-0">
                <div className="p-4 flex items-center gap-4 justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#A8DADC]/20">
                      {res.type === 'pdf' ? (
                        <FileText className="text-[#A8DADC] w-6 h-6" />
                      ) : (
                        <Video className="text-[#A8DADC] w-6 h-6" />
                      )}
                    </div>
                    <div>
                      <p className="text-[#F1FAEE] font-medium">{res.fileName}</p>
                      <p className="text-[#A8DADC] text-sm">Shared: {new Date(res.timestamp).toLocaleString()}</p>
                    </div>
                  </div>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button variant="outline" className="border-[#457B9D]/30 text-[#A8DADC]">
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                  </motion.div>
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
