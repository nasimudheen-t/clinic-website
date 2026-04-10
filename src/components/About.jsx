import { CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const About = () => {
  const benefits = [
    "Personalized patient care plans",
    "State-of-the-art medical equipment",
    "Strict hygiene and safety protocols",
    "Affordable treatment options"
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative">
              <img 
                src="/doctor.png" 
                alt="Dr. Arun Kumar" 
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
              
              <div className="absolute bottom-6 left-6 right-6 text-white text-center">
                <h3 className="text-2xl font-bold mb-1">Dr. Arun Kumar</h3>
                <p className="text-white/90 font-medium">Chief Physician, MBBS, MD</p>
              </div>
            </div>
            
            {/* Experience Badge */}
            <div className="absolute -right-8 top-12 bg-white px-6 py-4 rounded-xl shadow-soft border border-slate-50 hidden md:block">
              <div className="text-primary-600 font-bold text-3xl mb-1">10+</div>
              <div className="text-slate-600 text-sm font-medium">Years of<br/>Experience</div>
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div
             initial={{ opacity: 0, x: 30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.6 }}
          >
            <span className="text-primary-600 font-bold tracking-wider text-sm uppercase mb-2 block">Meet The Doctor</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 leading-tight">
              Compassionate Care by an Expert You Can Trust
            </h2>
            
            <div className="space-y-4 text-slate-600 mb-8 text-lg">
              <p>
                Dr. Arun Kumar brings over a decade of clinical experience in Internal Medicine and General Practice. Dedicated to evidence-based medicine, he ensures every patient receives accurate diagnosis and effective treatment.
              </p>
              <p>
                "My philosophy is simple: treat every patient like family. We listen carefully to your concerns and work with you to build a roadmap to better health."
              </p>
            </div>

            <ul className="space-y-4 mb-10">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-success-500 flex-shrink-0" />
                  <span className="text-slate-700 font-medium">{benefit}</span>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-6 p-6 bg-slate-50 rounded-2xl border border-slate-100">
              <img src="/doctor.png" alt="Signature" className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-sm block sm:hidden" />
              <div>
                <h4 className="font-bold text-slate-900">Dr. Arun Kumar</h4>
                <p className="text-slate-500 text-sm">Founder & Lead Doctor at CarePlus</p>
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
