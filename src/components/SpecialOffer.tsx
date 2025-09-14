'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Gift, Clock, Truck, Shield, AlertCircle } from 'lucide-react';

export default function SpecialOffer() {
  const [timeLeft, setTimeLeft] = useState({
    days: 7,
    hours: 12,
    minutes: 30,
    seconds: 45
  });

  const [remainingStock, setRemainingStock] = useState(47);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    // Simulate stock decrease
    const stockTimer = setInterval(() => {
      setRemainingStock(prev => Math.max(30, prev - Math.floor(Math.random() * 2)));
    }, 30000);

    return () => {
      clearInterval(timer);
      clearInterval(stockTimer);
    };
  }, []);

  return (
    <section className="py-16 bg-gradient-to-br from-red-50 to-green-50">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border-4 border-red-200">
            {/* Header */}
            <div className="bg-gradient-to-r from-red-600 to-red-700 text-white p-8 text-center">
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Gift className="h-16 w-16 mx-auto mb-4" />
                <h2 className="text-3xl md:text-4xl font-bold mb-2">
                  🇸🇦 عرض اليوم الوطني الـ94 🇸🇦
                </h2>
                <p className="text-xl">
                  خصم حصري 94% - لفترة محدودة جداً
                </p>
              </motion.div>
            </div>

            {/* Countdown Timer */}
            <div className="bg-gray-900 text-white p-6">
              <div className="text-center mb-4">
                <Clock className="h-8 w-8 mx-auto mb-2 text-red-400" />
                <h3 className="text-xl font-bold">ينتهي العرض خلال:</h3>
              </div>
              
              <div className="grid grid-cols-4 gap-4 max-w-md mx-auto">
                {[
                  { label: 'يوم', value: timeLeft.days },
                  { label: 'ساعة', value: timeLeft.hours },
                  { label: 'دقيقة', value: timeLeft.minutes },
                  { label: 'ثانية', value: timeLeft.seconds }
                ].map((item, index) => (
                  <div key={index} className="text-center">
                    <div className="bg-red-600 rounded-lg p-3 mb-2">
                      <div className="text-2xl font-bold">
                        {item.value.toString().padStart(2, '0')}
                      </div>
                    </div>
                    <div className="text-sm text-gray-300">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Offer Details */}
            <div className="p-8">
              <div className="text-center mb-8">
                <div className="flex items-center justify-center space-x-4 space-x-reverse mb-6">
                  <div className="text-right">
                    <div className="text-gray-500 line-through text-2xl">4,999 ريال</div>
                    <div className="text-5xl font-bold text-green-600">299 ريال</div>
                    <div className="text-sm text-gray-600">فقط لليوم الوطني</div>
                  </div>
                  <div className="bg-red-500 text-white px-6 py-3 rounded-full transform -rotate-12">
                    <span className="text-2xl font-bold">وفر 4,700 ريال</span>
                  </div>
                </div>

                {/* Stock Alert */}
                <motion.div 
                  animate={{ scale: [1, 1.02, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="bg-red-100 border border-red-300 rounded-xl p-4 mb-6"
                >
                  <div className="flex items-center justify-center text-red-700">
                    <AlertCircle className="h-5 w-5 ml-2" />
                    <span className="font-bold">
                      تحذير: متبقي {remainingStock} عبوة فقط في المخزن!
                    </span>
                  </div>
                </motion.div>

                {/* Bonuses */}
                <div className="grid md:grid-cols-3 gap-4 mb-8">
                  <div className="bg-green-50 rounded-xl p-4 border border-green-200">
                    <Truck className="h-8 w-8 text-green-600 mx-auto mb-2" />
                    <h4 className="font-bold text-green-800 mb-1">شحن مجاني</h4>
                    <p className="text-sm text-green-700">لجميع مناطق المملكة</p>
                  </div>
                  
                  <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
                    <Shield className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                    <h4 className="font-bold text-blue-800 mb-1">ضمان ذهبي</h4>
                    <p className="text-sm text-blue-700">15 يوم استرداد كامل</p>
                  </div>
                  
                  <div className="bg-purple-50 rounded-xl p-4 border border-purple-200">
                    <Gift className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                    <h4 className="font-bold text-purple-800 mb-1">هدية مجانية</h4>
                    <p className="text-sm text-purple-700">كتيب الاستخدام الأمثل</p>
                  </div>
                </div>

                {/* CTA Button */}
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  animate={{ 
                    boxShadow: [
                      "0 0 0 0 rgba(34, 197, 94, 0.7)",
                      "0 0 0 10px rgba(34, 197, 94, 0)",
                      "0 0 0 0 rgba(34, 197, 94, 0)"
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white font-bold py-6 px-8 rounded-2xl text-2xl shadow-2xl hover:shadow-3xl transition-all duration-300"
                  onClick={() => document.getElementById('order-form')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  🚀 احجز عرض اليوم الوطني الآن
                </motion.button>

                <p className="text-sm text-gray-600 mt-4">
                  * العرض ساري حتى نفاد الكمية أو انتهاء الوقت المحدد
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

