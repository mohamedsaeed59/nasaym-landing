'use client';

import { motion } from 'framer-motion';
import { Users, Star, Award, TrendingUp } from 'lucide-react';

export default function Stats() {
  const stats = [
    {
      icon: Users,
      number: "15,000+",
      label: "عميل راضي",
      color: "text-blue-600"
    },
    {
      icon: Star,
      number: "4.9/5",
      label: "تقييم العملاء",
      color: "text-yellow-500"
    },
    {
      icon: Award,
      number: "100%",
      label: "طبيعي وأصيل",
      color: "text-green-600"
    },
    {
      icon: TrendingUp,
      number: "98%",
      label: "معدل الرضا",
      color: "text-purple-600"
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
            أرقام تتحدث عن نفسها
          </h2>
          <p className="text-xl text-gray-600">
            ثقة آلاف العملاء في جودة منتجاتنا
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition-shadow duration-300">
                <stat.icon className={`h-12 w-12 ${stat.color} mx-auto mb-4`} />
                <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">
                  {stat.label}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

