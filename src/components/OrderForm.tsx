'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { ShoppingCart, Phone, MapPin, User, Gift, Shield, Truck } from 'lucide-react';

export default function OrderForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: '',
    address: '',
    quantity: 1
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const cities = [
    'الرياض', 'جدة', 'مكة المكرمة', 'المدينة المنورة', 'الدمام', 'الخبر', 'الظهران',
    'الطائف', 'بريدة', 'تبوك', 'خميس مشيط', 'حائل', 'الجبيل', 'نجران', 'ينبع',
    'الأحساء', 'القطيف', 'عرعر', 'سكاكا', 'جازان', 'أبها', 'القنفذة', 'الباحة'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Here you would typically send the data to your backend
    console.log('Order submitted:', formData);
    
    // Redirect to success page or show success message
    alert('تم استلام طلبك بنجاح! سيتم التواصل معك خلال دقائق لتأكيد الطلب.');
    
    setIsSubmitting(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const totalPrice = formData.quantity * 299;
  const originalPrice = formData.quantity * 4999;
  const savings = originalPrice - totalPrice;

  return (
    <>
      {/* Fixed Order Button for Mobile */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 z-40 md:hidden">
        <motion.button 
          whileTap={{ scale: 0.95 }}
          className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white font-bold py-4 px-6 rounded-xl text-lg shadow-lg"
          onClick={() => document.getElementById('order-form')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <ShoppingCart className="inline h-5 w-5 ml-2" />
          اطلب الآن - 299 ريال
        </motion.button>
      </div>

      {/* Floating Order Form */}
      <motion.div 
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="fixed left-4 top-1/2 transform -translate-y-1/2 z-50 hidden lg:block"
      >
        <div className="bg-white rounded-2xl shadow-2xl p-6 w-80 border-2 border-green-200">
          <div className="text-center mb-6">
            <div className="bg-red-500 text-white px-4 py-2 rounded-full inline-block mb-4">
              <span className="font-bold">خصم 94% - عرض محدود</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">اطلب الآن</h3>
            <div className="text-3xl font-bold text-green-600">299 ريال</div>
            <div className="text-gray-500 line-through">4,999 ريال</div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                <User className="inline h-4 w-4 ml-1" />
                الاسم الكامل
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="أدخل اسمك الكامل"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                <Phone className="inline h-4 w-4 ml-1" />
                رقم الجوال
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                required
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="05xxxxxxxx"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                <MapPin className="inline h-4 w-4 ml-1" />
                المدينة
              </label>
              <select
                name="city"
                value={formData.city}
                onChange={handleInputChange}
                required
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="">اختر المدينة</option>
                {cities.map(city => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                الكمية
              </label>
              <select
                name="quantity"
                value={formData.quantity}
                onChange={handleInputChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value={1}>عبوة واحدة - 299 ريال</option>
                <option value={2}>عبوتان - 598 ريال (الأكثر شعبية)</option>
                <option value={3}>3 عبوات - 897 ريال (وفر أكثر)</option>
              </select>
            </div>

            <div className="bg-green-50 rounded-lg p-4 border border-green-200">
              <div className="flex justify-between items-center mb-2">
                <span>المجموع:</span>
                <span className="font-bold text-green-600">{totalPrice} ريال</span>
              </div>
              <div className="flex justify-between items-center text-sm text-gray-600">
                <span>وفرت:</span>
                <span className="font-bold text-red-600">{savings} ريال</span>
              </div>
            </div>

            <motion.button
              type="submit"
              disabled={isSubmitting}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white font-bold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50"
            >
              {isSubmitting ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white ml-2"></div>
                  جاري الإرسال...
                </div>
              ) : (
                <>
                  <ShoppingCart className="inline h-5 w-5 ml-2" />
                  أكد طلبك الآن
                </>
              )}
            </motion.button>
          </form>

          <div className="mt-4 space-y-2 text-xs text-gray-600">
            <div className="flex items-center">
              <Truck className="h-4 w-4 ml-1 text-green-600" />
              <span>شحن مجاني لجميع المناطق</span>
            </div>
            <div className="flex items-center">
              <Shield className="h-4 w-4 ml-1 text-blue-600" />
              <span>ضمان استرداد 15 يوم</span>
            </div>
            <div className="flex items-center">
              <Gift className="h-4 w-4 ml-1 text-purple-600" />
              <span>دفع عند الاستلام متاح</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main Order Section */}
      <section id="order-form" className="py-16 bg-gradient-to-br from-green-50 to-white">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto lg:hidden"
          >
            <div className="bg-white rounded-2xl shadow-2xl p-8 border-2 border-green-200">
              <div className="text-center mb-8">
                <div className="bg-red-500 text-white px-6 py-3 rounded-full inline-block mb-4">
                  <span className="font-bold text-lg">🇸🇦 عرض اليوم الوطني - خصم 94% 🇸🇦</span>
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">اطلب عسل رويال الآن</h2>
                <div className="flex items-center justify-center space-x-4 space-x-reverse">
                  <div className="text-4xl font-bold text-green-600">299 ريال</div>
                  <div className="text-xl text-gray-500 line-through">4,999 ريال</div>
                </div>
                <p className="text-green-600 font-semibold mt-2">وفر 4,700 ريال اليوم فقط!</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      <User className="inline h-4 w-4 ml-1" />
                      الاسم الكامل *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-lg"
                      placeholder="أدخل اسمك الكامل"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      <Phone className="inline h-4 w-4 ml-1" />
                      رقم الجوال *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-lg"
                      placeholder="05xxxxxxxx"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      <MapPin className="inline h-4 w-4 ml-1" />
                      المدينة *
                    </label>
                    <select
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      required
                      className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-lg"
                    >
                      <option value="">اختر المدينة</option>
                      {cities.map(city => (
                        <option key={city} value={city}>{city}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      الكمية
                    </label>
                    <select
                      name="quantity"
                      value={formData.quantity}
                      onChange={handleInputChange}
                      className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-lg"
                    >
                      <option value={1}>عبوة واحدة - 299 ريال</option>
                      <option value={2}>عبوتان - 598 ريال (الأكثر شعبية)</option>
                      <option value={3}>3 عبوات - 897 ريال (وفر أكثر)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    العنوان التفصيلي (اختياري)
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-lg"
                    placeholder="الحي، الشارع، رقم المبنى (اختياري)"
                  />
                </div>

                <div className="bg-green-50 rounded-xl p-6 border border-green-200">
                  <h3 className="font-bold text-green-800 mb-4">ملخص الطلب:</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>عسل رويال × {formData.quantity}</span>
                      <span className="font-bold">{totalPrice} ريال</span>
                    </div>
                    <div className="flex justify-between text-green-600">
                      <span>الشحن</span>
                      <span className="font-bold">مجاني</span>
                    </div>
                    <div className="border-t border-green-200 pt-2 flex justify-between text-lg">
                      <span className="font-bold">المجموع الكلي:</span>
                      <span className="font-bold text-green-600">{totalPrice} ريال</span>
                    </div>
                    <div className="text-sm text-red-600 font-bold">
                      وفرت: {savings} ريال من السعر الأصلي!
                    </div>
                  </div>
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white font-bold py-6 px-8 rounded-xl text-xl shadow-2xl hover:shadow-3xl transition-all duration-300 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <div className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white ml-3"></div>
                      جاري إرسال الطلب...
                    </div>
                  ) : (
                    <>
                      <ShoppingCart className="inline h-6 w-6 ml-3" />
                      أكد طلبك الآن - دفع عند الاستلام
                    </>
                  )}
                </motion.button>

                <div className="grid grid-cols-3 gap-4 mt-6 text-center text-sm">
                  <div className="flex flex-col items-center">
                    <Truck className="h-8 w-8 text-green-600 mb-2" />
                    <span className="font-bold">شحن مجاني</span>
                    <span className="text-gray-600">لجميع المناطق</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <Shield className="h-8 w-8 text-blue-600 mb-2" />
                    <span className="font-bold">ضمان ذهبي</span>
                    <span className="text-gray-600">15 يوم</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <Gift className="h-8 w-8 text-purple-600 mb-2" />
                    <span className="font-bold">دفع آمن</span>
                    <span className="text-gray-600">عند الاستلام</span>
                  </div>
                </div>

                <p className="text-xs text-gray-600 text-center mt-4">
                  * بالضغط على &quot;أكد طلبك الآن&quot; فإنك توافق على شروط وأحكام الخدمة. 
                  سيتم التواصل معك خلال دقائق لتأكيد الطلب.
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

