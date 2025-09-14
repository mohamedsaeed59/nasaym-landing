'use client';

import { motion } from 'framer-motion';
import { Crown, Star, Gift } from 'lucide-react';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-green-50 to-white py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div 
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center lg:text-right"
          >
            {/* Saudi Flag Badge */}
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="inline-flex items-center bg-green-600 text-white px-4 py-2 rounded-full mb-6"
            >
              <span className="text-2xl ml-2">🇸🇦</span>
              <span className="font-semibold">منتج سعودي أصيل</span>
            </motion.div>

            <motion.h1 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight"
            >
              عسل رويال
              <span className="block text-green-600">نسائم الحياة</span>
            </motion.h1>

            <motion.p 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl md:text-2xl text-gray-700 mb-8 leading-relaxed"
            >
              الخلطة السرية للطاقة والحيوية
              <br />
              <span className="text-green-600 font-semibold">من قلب الوطن إلى بيتك</span>
            </motion.p>

            {/* Price Section */}
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="bg-white rounded-2xl shadow-xl p-6 mb-8 border-2 border-green-200"
            >
              <div className="text-center">
                <div className="flex items-center justify-center mb-4">
                  <Gift className="h-8 w-8 text-red-500 ml-2" />
                  <span className="text-2xl font-bold text-red-600">عرض اليوم الوطني الـ94</span>
                </div>
                
                <div className="flex items-center justify-center space-x-4 space-x-reverse mb-4">
                  <div className="text-right">
                    <div className="text-gray-500 line-through text-xl">4,999 ريال</div>
                    <div className="text-4xl font-bold text-green-600">299 ريال فقط</div>
                  </div>
                  <div className="bg-red-500 text-white px-4 py-2 rounded-full">
                    <span className="text-2xl font-bold">خصم 94%</span>
                  </div>
                </div>

                <div className="text-sm text-gray-600 mb-4">
                  🚚 شحن مجاني لجميع مناطق المملكة
                  <br />
                  💰 دفع عند الاستلام متاح
                  <br />
                  🛡️ ضمان ذهبي 15 يوم
                </div>

                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white font-bold py-4 px-8 rounded-xl text-xl shadow-lg hover:shadow-xl transition-all duration-300"
                  onClick={() => document.getElementById('order-form')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  اطلب الآن - عرض محدود ⚡
                </motion.button>
              </div>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex items-center justify-center space-x-6 space-x-reverse text-sm text-gray-600"
            >
              <div className="flex items-center">
                <Star className="h-5 w-5 text-yellow-500 ml-1" />
                <span>تقييم 4.9/5</span>
              </div>
              <div className="flex items-center">
                <Crown className="h-5 w-5 text-green-600 ml-1" />
                <span>15,000+ عميل راضي</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Product Image */}
          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="relative bg-gradient-to-br from-yellow-100 to-amber-100 rounded-3xl p-8 shadow-2xl">
              <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold animate-pulse">
                47 عبوة متبقية
              </div>
              
              <div className="relative h-96 w-full">
                <Image
                  src="/api/placeholder/400/400"
                  alt="عسل رويال نسائم الحياة"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              
              {/* Floating Elements */}
              <motion.div 
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute top-8 left-8 bg-white rounded-full p-3 shadow-lg"
              >
                <Crown className="h-6 w-6 text-yellow-500" />
              </motion.div>
              
              <motion.div 
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
                className="absolute bottom-8 left-8 bg-white rounded-full p-3 shadow-lg"
              >
                <Star className="h-6 w-6 text-green-500" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

