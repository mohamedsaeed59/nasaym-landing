'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "ما هو عسل رويال وما مكوناته؟",
      answer: "عسل رويال هو خلطة طبيعية من أجود أنواع العسل السعودي مع غذاء ملكات النحل والجينسنغ وحبوب اللقاح. جميع المكونات طبيعية 100% ومرخصة من هيئة الغذاء والدواء السعودية."
    },
    {
      question: "كم من الوقت أحتاج لرؤية النتائج؟",
      answer: "معظم عملائنا يشعرون بالفرق من الأسبوع الأول. للحصول على أفضل النتائج، ننصح بالاستخدام المنتظم لمدة شهر كامل. نحن واثقون من منتجنا لدرجة أننا نقدم ضمان استرداد كامل خلال 15 يوم."
    },
    {
      question: "هل المنتج آمن وله آثار جانبية؟",
      answer: "المنتج طبيعي 100% وآمن تماماً. مرخص من هيئة الغذاء والدواء السعودية وحاصل على شهادات الجودة العالمية. لا توجد آثار جانبية معروفة، لكن ننصح باستشارة الطبيب في حالة وجود حساسية من منتجات النحل."
    },
    {
      question: "كيف أستخدم المنتج؟",
      answer: "ملعقة صغيرة يومياً على الريق صباحاً، أو حسب إرشادات الاستخدام المرفقة مع المنتج. يمكن تناوله مباشرة أو مع كوب ماء دافئ. للحصول على أفضل النتائج، استخدمه بانتظام يومياً."
    },
    {
      question: "ما هي طرق الدفع والشحن المتاحة؟",
      answer: "نوفر الدفع عند الاستلام (الأكثر شعبية)، الدفع بالبطاقة الائتمانية، مدى، STC Pay، وتحويل بنكي. الشحن مجاني لجميع مناطق المملكة ويصل خلال 2-3 أيام عمل."
    },
    {
      question: "ماذا لو لم أكن راضياً عن المنتج؟",
      answer: "نقدم ضمان ذهبي لمدة 15 يوم. إذا لم تكن راضياً عن النتائج لأي سبب، يمكنك إرجاع المنتج واسترداد أموالك كاملة دون أي أسئلة. رضاك هو أولويتنا الأولى."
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
          <HelpCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            الأسئلة الشائعة
          </h2>
          <p className="text-xl text-gray-600">
            إجابات على أهم الأسئلة التي قد تخطر ببالك
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="mb-4"
            >
              <div className="bg-gray-50 rounded-2xl shadow-lg overflow-hidden">
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full p-6 text-right flex items-center justify-between hover:bg-gray-100 transition-colors duration-200"
                >
                  <span className="text-lg font-bold text-gray-900 flex-1">
                    {faq.question}
                  </span>
                  <motion.div
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="h-6 w-6 text-green-600" />
                  </motion.div>
                </button>
                
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="p-6 pt-0 text-gray-700 leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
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
          <div className="bg-green-50 rounded-2xl p-8 border border-green-200">
            <h3 className="text-2xl font-bold text-green-800 mb-4">
              لديك سؤال آخر؟
            </h3>
            <p className="text-green-700 mb-6">
              فريق خدمة العملاء متاح 24/7 للإجابة على جميع استفساراتك
            </p>
            <div className="flex items-center justify-center space-x-4 space-x-reverse">
              <a 
                href="https://wa.me/966554440765" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-green-600 text-white font-bold py-3 px-6 rounded-xl hover:bg-green-700 transition-colors duration-300"
              >
                تواصل عبر الواتساب
              </a>
              <a 
                href="tel:+966554440765"
                className="bg-white text-green-600 font-bold py-3 px-6 rounded-xl border-2 border-green-600 hover:bg-green-600 hover:text-white transition-colors duration-300"
              >
                اتصل بنا الآن
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

