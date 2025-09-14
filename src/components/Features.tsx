'use client';

import { motion } from 'framer-motion';
import { Crown, Shield, Heart, Zap } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: Crown,
      title: "منتج سعودي أصيل",
      description: "من أجود أنواع العسل السعودي، منتج محلياً بأعلى معايير الجودة",
      color: "bg-green-100 text-green-600"
    },
    {
      icon: Shield,
      title: "مرخص ومعتمد",
      description: "حاصل على ترخيص هيئة الغذاء والدواء السعودية وشهادات الجودة العالمية",
      color: "bg-blue-100 text-blue-600"
    },
    {
      icon: Heart,
      title: "صحي وطبيعي 100%",
      description: "خالي من المواد الحافظة والإضافات الصناعية، طبيعي بالكامل",
      color: "bg-red-100 text-red-600"
    },
    {
      icon: Zap,
      title: "طاقة وحيوية",
      description: "يمنحك الطاقة والنشاط طوال اليوم، مثالي للرياضيين ورجال الأعمال",
      color: "bg-yellow-100 text-yellow-600"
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
            لماذا نسائم الحياة؟
          </h2>
          <p className="text-xl text-gray-600">
            مميزات تجعلنا الخيار الأول للعسل الطبيعي في المملكة
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className={`w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center mb-6`}>
                <feature.icon className="h-8 w-8" />
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {feature.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

