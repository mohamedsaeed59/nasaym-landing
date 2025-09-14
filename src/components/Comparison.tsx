'use client';

import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';

export default function Comparison() {
  const features = [
    "منتج سعودي أصيل",
    "مرخص من هيئة الغذاء والدواء",
    "خالي من المواد الحافظة",
    "ضمان استرداد الأموال",
    "شحن مجاني",
    "دفع عند الاستلام",
    "خدمة عملاء 24/7",
    "تركيبة طبيعية 100%",
    "نتائج مضمونة خلال 7 أيام",
    "سعر مناسب وعادل"
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            لماذا نسائم الحياة أفضل من المنافسين؟
          </h2>
          <p className="text-xl text-gray-600">
            مقارنة شاملة تظهر تفوقنا في جميع الجوانب
          </p>
        </motion.div>

        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="bg-gradient-to-r from-green-600 to-green-700 text-white p-6">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <h3 className="text-xl font-bold">المنافسون</h3>
                </div>
                <div>
                  <h3 className="text-xl font-bold">المميزات</h3>
                </div>
                <div>
                  <h3 className="text-xl font-bold">نسائم الحياة</h3>
                  <div className="text-sm mt-1 opacity-90">الخيار الأفضل</div>
                </div>
              </div>
            </div>

            <div className="divide-y divide-gray-200">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ x: -50, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.05 }}
                  viewport={{ once: true }}
                  className="grid grid-cols-3 gap-4 p-4 hover:bg-gray-50 transition-colors duration-200"
                >
                  <div className="flex items-center justify-center">
                    <X className="h-6 w-6 text-red-500" />
                  </div>
                  <div className="flex items-center justify-center text-center">
                    <span className="font-medium text-gray-900">{feature}</span>
                  </div>
                  <div className="flex items-center justify-center">
                    <Check className="h-6 w-6 text-green-500" />
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="bg-green-50 p-6 text-center">
              <h4 className="text-xl font-bold text-green-800 mb-2">
                النتيجة واضحة: نسائم الحياة هو الخيار الأمثل
              </h4>
              <p className="text-green-700 mb-4">
                لا تضيع وقتك مع المنافسين، احصل على الأفضل من البداية
              </p>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-green-600 text-white font-bold py-3 px-8 rounded-xl hover:bg-green-700 transition-colors duration-300"
                onClick={() => document.getElementById('order-form')?.scrollIntoView({ behavior: 'smooth' })}
              >
                اختر الأفضل الآن
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

