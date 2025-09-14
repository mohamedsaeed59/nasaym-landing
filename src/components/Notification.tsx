'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, X } from 'lucide-react';

interface NotificationProps {
  show: boolean;
  message: string;
}

export default function Notification({ show, message }: NotificationProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ x: -400, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -400, opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="fixed bottom-4 right-4 z-50 max-w-sm"
        >
          <div className="bg-white rounded-lg shadow-2xl border border-gray-200 p-4">
            <div className="flex items-center space-x-3 space-x-reverse">
              <div className="bg-green-100 p-2 rounded-full">
                <ShoppingCart className="h-5 w-5 text-green-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">
                  {message}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  طلب جديد تم تأكيده
                </p>
              </div>
              <div className="bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                جديد
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

