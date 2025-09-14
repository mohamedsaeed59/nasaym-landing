'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import Image from 'next/image';

export default function Testimonials() {
  const testimonials = [
    {
      name: "أحمد العتيبي",
      location: "الرياض",
      rating: 5,
      text: "والله منتج رائع! استخدمته لمدة شهر وحسيت بفرق كبير في الطاقة والنشاط. أنصح فيه بقوة.",
      image: "/api/placeholder/80/80"
    },
    {
      name: "سارة المطيري",
      location: "جدة",
      rating: 5,
      text: "طلبت لزوجي وكانت النتيجة مذهلة. المنتج أصلي وجودته عالية. شكراً نسائم الحياة.",
      image: "/api/placeholder/80/80"
    },
    {
      name: "محمد الغامدي",
      location: "الدمام",
      rating: 5,
      text: "كرياضي، أحتاج طاقة طبيعية. عسل رويال أعطاني ما أحتاجه بدون أي آثار جانبية.",
      image: "/api/placeholder/80/80"
    },
    {
      name: "فاطمة الزهراني",
      location: "مكة المكرمة",
      rating: 5,
      text: "منتج ممتاز وخدمة عملاء رائعة. وصل في الوقت المحدد والجودة فاقت التوقعات.",
      image: "/api/placeholder/80/80"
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
            ماذا يقول عملاؤنا؟
          </h2>
          <p className="text-xl text-gray-600">
            تجارب حقيقية من عملاء راضين عن منتجاتنا
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-center mb-4">
                <div className="relative w-12 h-12 ml-3">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    className="rounded-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.location}</p>
                </div>
              </div>

              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>

              <div className="relative">
                <Quote className="h-8 w-8 text-green-200 absolute -top-2 -right-2" />
                <p className="text-gray-700 leading-relaxed relative z-10">
                  &quot;{testimonial.text}&quot;
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <div className="bg-green-600 text-white rounded-2xl p-8 shadow-xl">
            <h3 className="text-2xl font-bold mb-4">
              انضم إلى آلاف العملاء الراضين
            </h3>
            <p className="text-lg mb-6">
              أكثر من 15,000 عميل جرب المنتج وحقق نتائج مذهلة
            </p>
            <div className="flex items-center justify-center space-x-4 space-x-reverse">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
                ))}
              </div>
              <span className="text-xl font-bold">4.9/5</span>
              <span className="text-lg">(2,847 تقييم)</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

