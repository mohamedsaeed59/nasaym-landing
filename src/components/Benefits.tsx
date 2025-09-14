'use client';

import { motion } from 'framer-motion';
import { Zap, Heart, Shield, Crown, Users, TrendingUp } from 'lucide-react';

export default function Benefits() {
  const benefits = [
    {
      icon: Zap,
      title: "زيادة الطاقة والنشاط",
      description: "يمنحك دفعة طاقة طبيعية تدوم طوال اليوم دون تعب أو إرهاق"
    },
    {
      icon: Heart,
      title: "تقوية جهاز المناعة",
      description: "يعزز مناعة الجسم الطبيعية ويحميك من الأمراض والعدوى"
    },
    {
      icon: Shield,
      title: "مضاد طبيعي للأكسدة",
      description: "يحارب الجذور الحرة ويؤخر علامات الشيخوخة المبكرة"
    },
    {
      icon: Crown,
      title: "تحسين الأداء الذهني",
      description: "يزيد التركيز والذاكرة ويحسن الأداء العقلي والذهني"
    },
    {
      icon: Users,
      title: "تعزيز الصحة الجنسية",
      description: "يحسن الأداء والرغبة الجنسية بطريقة طبيعية وآمنة"
    },
    {
      icon: TrendingUp,
      title: "تحسين الهضم",
      description: "يساعد على الهضم ويهدئ المعدة ويقلل من مشاكل الجهاز الهضمي"
    }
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
            فوائد عسل رويال المذهلة
          </h2>
          <p className="text-xl text-gray-600">
            اكتشف كيف يمكن لعسل رويال أن يغير حياتك للأفضل
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="bg-gradient-to-br from-green-50 to-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                <div className="flex items-start space-x-4 space-x-reverse">
                  <div className="bg-green-100 text-green-600 p-3 rounded-xl group-hover:bg-green-600 group-hover:text-white transition-colors duration-300">
                    <benefit.icon className="h-6 w-6" />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {benefit.title}
                    </h3>
                    
                    <p className="text-gray-600 leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <div className="bg-gradient-to-r from-green-600 to-green-700 text-white rounded-2xl p-8 shadow-xl">
            <h3 className="text-2xl font-bold mb-4">
              🎯 النتيجة المضمونة خلال 7 أيام
            </h3>
            <p className="text-lg mb-6">
              ستشعر بالفرق من أول أسبوع أو نعيد لك أموالك كاملة
            </p>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-green-600 font-bold py-3 px-8 rounded-xl hover:shadow-lg transition-all duration-300"
              onClick={() => document.getElementById('order-form')?.scrollIntoView({ behavior: 'smooth' })}
            >
              جرب الآن بضمان كامل
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

