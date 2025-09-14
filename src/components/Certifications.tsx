'use client';

import { motion } from 'framer-motion';
import { Shield, Award, CheckCircle, Star, Crown, Zap } from 'lucide-react';

export default function Certifications() {
  const certifications = [
    {
      icon: Shield,
      title: "هيئة الغذاء والدواء",
      subtitle: "السعودية",
      description: "مرخص ومعتمد"
    },
    {
      icon: Award,
      title: "شهادة الجودة",
      subtitle: "ISO 22000",
      description: "معايير دولية"
    },
    {
      icon: CheckCircle,
      title: "فحص مختبري",
      subtitle: "معتمد",
      description: "نقاء 100%"
    },
    {
      icon: Star,
      title: "منتج طبيعي",
      subtitle: "عضوي",
      description: "خالي من الكيماويات"
    },
    {
      icon: Crown,
      title: "صنع في السعودية",
      subtitle: "منتج وطني",
      description: "فخر الصناعة المحلية"
    },
    {
      icon: Zap,
      title: "ضمان الجودة",
      subtitle: "15 يوم",
      description: "استرداد كامل"
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            شهادات الجودة والاعتماد
          </h2>
          <p className="text-xl text-gray-600">
            منتج معتمد ومرخص من أعلى الجهات الرسمية
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 text-center group hover:scale-105"
            >
              <div className="bg-green-100 text-green-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-green-600 group-hover:text-white transition-colors duration-300">
                <cert.icon className="h-8 w-8" />
              </div>
              
              <h3 className="font-bold text-gray-900 mb-1 text-sm">
                {cert.title}
              </h3>
              
              <p className="text-green-600 font-semibold text-xs mb-2">
                {cert.subtitle}
              </p>
              
              <p className="text-gray-600 text-xs">
                {cert.description}
              </p>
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
              🛡️ ثق في الجودة المضمونة
            </h3>
            <p className="text-lg mb-6">
              منتج معتمد من أعلى الجهات الرسمية في المملكة والعالم
            </p>
            <div className="flex items-center justify-center space-x-8 space-x-reverse text-sm">
              <div className="flex items-center">
                <Shield className="h-5 w-5 ml-2" />
                <span>مرخص رسمياً</span>
              </div>
              <div className="flex items-center">
                <Award className="h-5 w-5 ml-2" />
                <span>جودة مضمونة</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 ml-2" />
                <span>فحص مختبري</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

