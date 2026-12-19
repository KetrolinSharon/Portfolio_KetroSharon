import { AnimatePresence, motion } from 'framer-motion';
import { FileText, X } from 'lucide-react';

interface ResumeToastProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeToast({ open, onClose }: ResumeToastProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.98 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-md glass-panel rounded-2xl p-4 sm:p-5 border border-pink/30"
        >
          <div className="flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-full bg-rose/30 border border-pink/25 flex items-center justify-center shrink-0">
              <FileText className="w-4 h-4 text-pink" aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-champagne">
                Resume PDF pending upload
              </p>
              <p className="mt-1 text-xs leading-relaxed text-champagne/74">
                No fake download link is attached. Once you upload your actual PDF resume, this button will download it directly.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Dismiss notice"
              className="w-8 h-8 rounded-full flex items-center justify-center text-champagne/60 hover:text-champagne hover:bg-rose/20 cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
