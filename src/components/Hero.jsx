import { motion } from 'framer-motion';
import { CalendarCheck, PhoneCall, ShieldCheck, Clock, Users } from 'lucide-react';

const Hero = () => {
  const WHATSAPP_NUMBER = "8547636667"; 
  const WHATSAPP_MESSAGE = encodeURIComponent("Hello, I would like to book an appointment.");

  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -z-10 w-full h-full bg-gradient-to-br from-primary-50 to-white"></div>
      <div className="absolute top-[-10%] right-[-5%] w-[50%] h-[50%] rounded-full bg-primary-100/50 blur-3xl -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-100 text-primary-700 font-medium text-sm mb-6">
              <ShieldCheck className="w-4 h-4" />
              <span>Kerala's Trusted Healthcare</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-slate-900">
              Trusted Healthcare for <br className="hidden md:block"/>
              <span className="text-primary-600">Your Family</span>
            </h1>
            
            <p className="text-lg text-slate-600 mb-8 md:pr-12">
              Experienced doctors providing high-quality, compassionate care in the heart of Kochi. We prioritize your health and well-being.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-success-500 hover:bg-success-600 text-white px-8 py-4 rounded-xl font-semibold transition-all shadow-lg shadow-success-500/30 hover:shadow-success-500/40"
              >
                <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" className="w-5 h-5" />
                Book Appt on WhatsApp
              </a>
              <a 
                href="tel:+919876543210"
                className="inline-flex items-center justify-center gap-2 bg-white text-slate-700 border-2 border-slate-200 hover:border-primary-600 hover:text-primary-600 px-8 py-4 rounded-xl font-semibold transition-colors"
              >
                <PhoneCall className="w-5 h-5" />
                Call Now
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-slate-200 pt-8">
              <div className="flex flex-col gap-1">
                <span className="text-2xl font-bold text-slate-900">10+</span>
                <span className="text-sm text-slate-500 font-medium">Years Exp.</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-2xl font-bold text-slate-900">5k+</span>
                <span className="text-sm text-slate-500 font-medium">Happy Patients</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-2xl font-bold text-slate-900">4.9</span>
                <span className="text-sm text-slate-500 font-medium">Star Rating</span>
              </div>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative lg:h-[600px] flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-md lg:max-w-full">
              {/* Decorative block behind image */}
              <div className="absolute top-4 -right-4 bottom-4 -left-4 bg-primary-600 rounded-[2rem] -z-10 transform origin-bottom-right rotate-2"></div>
              
              <img 
                src="/hero.png" 
                alt="Clinic Hero Banner" 
                className="w-full h-auto object-cover rounded-[2rem] shadow-2xl relative z-10"
              />
              
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-soft z-20 flex items-center gap-4 border border-slate-100 animate-bounce" style={{ animationDuration: '3s' }}>
                <div className="bg-primary-100 p-3 rounded-full text-primary-600">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Open Today</h4>
                  <p className="text-xs text-slate-500">9:00 AM - 7:00 PM</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
