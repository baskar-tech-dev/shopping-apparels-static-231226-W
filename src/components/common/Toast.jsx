import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Info, AlertCircle } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export function Toast() {
  const { toast } = useStore();

  return (
    <div className="fixed bottom-16 lg:bottom-5 left-5 z-50 pointer-events-none">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            className="pointer-events-auto flex items-center gap-2.5 rounded-full bg-[#101426] text-white px-4 py-2.5 shadow-xl border border-[#6B35DB]/40 text-xs sm:text-sm font-medium"
            role="status"
            aria-live="polite"
          >
            {toast.type === 'error' ? (
              <AlertCircle className="w-4 h-4 text-[#FF3D57] shrink-0" />
            ) : toast.type === 'info' ? (
              <Info className="w-4 h-4 text-[#00C6F7] shrink-0" />
            ) : (
              <Check className="w-4 h-4 text-[#00C6F7] shrink-0" />
            )}
            <span>{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
