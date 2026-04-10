import { Stethoscope, Activity, Baby, Syringe, TestTube, Crosshair } from 'lucide-react';
import { motion } from 'framer-motion';

const services = [
  {
    icon: <Activity className="w-8 h-8" />,
    title: "General Checkup",
    description: "Comprehensive health assessments for early detection and prevention of illnesses."
  },
  {
    icon: <Crosshair className="w-8 h-8" />,
    title: "Dental Care",
    description: "Advanced dental treatments including cleaning, whitening, and restorative procedures."
  },
  {
    icon: <Baby className="w-8 h-8" />,
    title: "Pediatric Care",
    description: "Specialized, gentle medical care for infants, children, and adolescents."
  },
  {
    icon: <TestTube className="w-8 h-8" />,
    title: "Lab Testing",
    description: "Accurate and swift laboratory diagnostic services using modern equipment."
  },
  {
    icon: <Syringe className="w-8 h-8" />,
    title: "Vaccination",
    description: "Complete immunization schedules for children and necessary adult vaccines."
  },
  {
    icon: <Stethoscope className="w-8 h-8" />,
    title: "Specialist Consult",
    description: "Expert consultations across various medical specialties for complex cases."
  }
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary-600 font-bold tracking-wider text-sm uppercase mb-2 block">Our Services</span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Comprehensive Care Under One Roof</h2>
          <p className="text-slate-600">We offer a wide range of medical services to ensure that you and your family receive the best possible care without having to go anywhere else.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-soft hover:border-primary-100 transition-all group"
            >
              <div className="w-14 h-14 bg-primary-50 text-primary-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary-600 group-hover:text-white transition-colors">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
              <p className="text-slate-600 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;
