'use client';

import { motion } from 'framer-motion';
import { Crown } from 'lucide-react';

export default function Header() {
  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="bg-white shadow-lg sticky top-0 z-50"
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-center">
          <div className="flex items-center space-x-3 space-x-reverse">
            <Crown className="h-8 w-8 text-green-600" />
            <h1 className="text-2xl md:text-3xl font-bold text-green-800">
              نسائم الحياة
            </h1>
            <div className="text-sm text-gray-600">
              للعسل الطبيعي الأصيل
            </div>
          </div>
        </div>
      </div>
    </motion.header>
  );
}

