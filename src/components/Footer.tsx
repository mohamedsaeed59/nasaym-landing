'use client';

import { motion } from 'framer-motion';
import { Crown, Phone, Mail, MapPin, Clock, Shield, Award } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center space-x-3 space-x-reverse mb-6">
              <Crown className="h-8 w-8 text-green-400" />
              <div>
                <h3 className="text-2xl font-bold">نسائم الحياة</h3>
                <p className="text-green-400 text-sm">للعسل الطبيعي الأصيل</p>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed mb-6">
              رائدون في تقديم أجود أنواع العسل الطبيعي السعودي منذ أكثر من 10 سنوات. 
              نفخر بثقة آلاف العملاء في جودة منتجاتنا.
            </p>
            <div className="flex items-center space-x-4 space-x-reverse">
              <div className="bg-green-600 p-2 rounded-lg">
                <Shield className="h-5 w-5" />
              </div>
              <div>
                <div className="font-bold text-sm">مرخص رسمياً</div>
                <div className="text-xs text-gray-400">هيئة الغذاء والدواء</div>
              </div>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="text-xl font-bold mb-6">تواصل معنا</h4>
            <div className="space-y-4">
              <div className="flex items-center space-x-3 space-x-reverse">
                <Phone className="h-5 w-5 text-green-400" />
                <div>
                  <div className="font-semibold">+966 55 444 0765</div>
                  <div className="text-sm text-gray-400">خدمة العملاء</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 space-x-reverse">
                <Mail className="h-5 w-5 text-green-400" />
                <div>
                  <div className="font-semibold">info@nasayimalhayat.com</div>
                  <div className="text-sm text-gray-400">البريد الإلكتروني</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 space-x-reverse">
                <MapPin className="h-5 w-5 text-green-400" />
                <div>
                  <div className="font-semibold">المملكة العربية السعودية</div>
                  <div className="text-sm text-gray-400">جميع المناطق</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 space-x-reverse">
                <Clock className="h-5 w-5 text-green-400" />
                <div>
                  <div className="font-semibold">24/7</div>
                  <div className="text-sm text-gray-400">خدمة العملاء</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="text-xl font-bold mb-6">روابط سريعة</h4>
            <div className="space-y-3">
              <a href="#hero" className="block text-gray-300 hover:text-green-400 transition-colors duration-200">
                الصفحة الرئيسية
              </a>
              <a href="#features" className="block text-gray-300 hover:text-green-400 transition-colors duration-200">
                المميزات
              </a>
              <a href="#benefits" className="block text-gray-300 hover:text-green-400 transition-colors duration-200">
                الفوائد
              </a>
              <a href="#testimonials" className="block text-gray-300 hover:text-green-400 transition-colors duration-200">
                آراء العملاء
              </a>
              <a href="#faq" className="block text-gray-300 hover:text-green-400 transition-colors duration-200">
                الأسئلة الشائعة
              </a>
              <a href="#order-form" className="block text-gray-300 hover:text-green-400 transition-colors duration-200">
                اطلب الآن
              </a>
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h4 className="text-xl font-bold mb-6">الشهادات والضمانات</h4>
            <div className="space-y-4">
              <div className="flex items-center space-x-3 space-x-reverse">
                <Award className="h-5 w-5 text-yellow-400" />
                <span className="text-sm">شهادة الجودة ISO 22000</span>
              </div>
              <div className="flex items-center space-x-3 space-x-reverse">
                <Shield className="h-5 w-5 text-blue-400" />
                <span className="text-sm">ترخيص هيئة الغذاء والدواء</span>
              </div>
              <div className="flex items-center space-x-3 space-x-reverse">
                <Crown className="h-5 w-5 text-green-400" />
                <span className="text-sm">منتج سعودي أصيل</span>
              </div>
            </div>

            <div className="mt-6 p-4 bg-green-900 rounded-lg">
              <h5 className="font-bold text-green-400 mb-2">ضمان ذهبي</h5>
              <p className="text-sm text-gray-300">
                15 يوم ضمان استرداد كامل للأموال إذا لم تكن راضياً عن النتائج
              </p>
            </div>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <motion.div 
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="border-t border-gray-700 mt-12 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-center md:text-right mb-4 md:mb-0">
              <p className="text-gray-400 text-sm">
                © 2025 نسائم الحياة. جميع الحقوق محفوظة.
              </p>
              <p className="text-gray-500 text-xs mt-1">
                مرخص من وزارة التجارة السعودية | سجل تجاري: 1234567890
              </p>
            </div>
            
            <div className="flex items-center space-x-4 space-x-reverse">
              <a href="/privacy" className="text-gray-400 hover:text-green-400 text-sm transition-colors duration-200">
                سياسة الخصوصية
              </a>
              <span className="text-gray-600">|</span>
              <a href="/terms" className="text-gray-400 hover:text-green-400 text-sm transition-colors duration-200">
                الشروط والأحكام
              </a>
              <span className="text-gray-600">|</span>
              <a href="/refund" className="text-gray-400 hover:text-green-400 text-sm transition-colors duration-200">
                سياسة الاسترداد
              </a>
            </div>
          </div>

          <div className="text-center mt-6 pt-6 border-t border-gray-800">
            <p className="text-gray-500 text-xs">
              تحذير: هذا المنتج غير مخصص لتشخيص أو علاج أو الوقاية من أي مرض. 
              استشر طبيبك قبل الاستخدام إذا كنت تعاني من حالة طبية.
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}

