'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Crown, 
  Shield, 
  Truck, 
  Clock, 
  Star, 
  Check, 
  X, 
  Phone, 
  Mail, 
  MapPin,
  ShoppingCart,
  Heart,
  Zap,
  Award,
  Users,
  TrendingUp,
  Gift,
  AlertCircle,
  ChevronDown
} from 'lucide-react';

import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import Features from '@/components/Features';
import Benefits from '@/components/Benefits';
import Testimonials from '@/components/Testimonials';
import Comparison from '@/components/Comparison';
import Certifications from '@/components/Certifications';
import SpecialOffer from '@/components/SpecialOffer';
import FAQ from '@/components/FAQ';
import OrderForm from '@/components/OrderForm';
import Footer from '@/components/Footer';
import Notification from '@/components/Notification';

export default function Home() {
  const [showNotification, setShowNotification] = useState(false);
  const [currentNotification, setCurrentNotification] = useState(0);

  const notifications = [
    "أحمد من الرياض طلب عسل رويال قبل 3 دقائق",
    "سارة من جدة طلبت عبوتين قبل 7 دقائق",
    "محمد من الدمام طلب عسل رويال قبل 12 دقيقة",
    "فاطمة من مكة طلبت عسل رويال قبل 15 دقيقة",
    "عبدالله من المدينة طلب عبوة قبل 18 دقيقة"
  ];

  useEffect(() => {
    const showNotificationTimer = setInterval(() => {
      setCurrentNotification((prev) => (prev + 1) % notifications.length);
      setShowNotification(true);
      
      setTimeout(() => {
        setShowNotification(false);
      }, 4000);
    }, 15000);

    // Show first notification after 5 seconds
    setTimeout(() => {
      setShowNotification(true);
      setTimeout(() => setShowNotification(false), 4000);
    }, 5000);

    return () => clearInterval(showNotificationTimer);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 font-cairo" dir="rtl">
      {/* Announcement Bar */}
      <div className="bg-red-600 text-white text-center py-3 animate-pulse">
        <p className="text-sm md:text-base font-semibold">
          🚨 عرض اليوم الوطني الـ94 - خصم حصري 94% - شحن مجاني - الكمية محدودة 🚨
        </p>
      </div>

      <Header />
      <Hero />
      <Stats />
      <Features />
      <Benefits />
      <Testimonials />
      <Comparison />
      <Certifications />
      <SpecialOffer />
      <FAQ />
      <Footer />
      
      <OrderForm />
      
      <Notification 
        show={showNotification}
        message={notifications[currentNotification]}
      />
    </div>
  );
}
