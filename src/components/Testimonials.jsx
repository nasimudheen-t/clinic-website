import { Star } from 'lucide-react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    name: "Rajesh Menon",
    review: "Very friendly doctor and quick service. The clinic is incredibly clean and they maintain all safety protocols. Highly recommended for families in Kochi.",
    rating: 5,
    role: "Local Resident"
  },
  {
    name: "Sneha Varghese",
    review: "Dr. Arun was very patient in listening to all my concerns. The medication prescribed worked perfectly. I'm very satisfied with the care provided.",
    rating: 5,
    role: "Patient"
  },
  {
    name: "Akhil Krishnan",
    review: "Clean clinic and professional staff. The best part is that I could book an appointment via WhatsApp and didn't have to wait in a crowded lobby.",
    rating: 4,
    role: "Business Owner"
  }
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary-600 font-bold tracking-wider text-sm uppercase mb-2 block">Patient Stories</span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">What Our Patients Say</h2>
          <p className="text-slate-600">Don't just take our word for it. Here is what people in our community have to say about their experience at CarePlus.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow relative"
            >
              {/* Quote marks */}
              <div className="absolute top-6 right-8 text-6xl text-primary-100 font-heading leading-none">"</div>
              
              <div className="flex gap-1 mb-6 relative z-10">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-5 h-5 ${i < testimonial.rating ? 'fill-yellow-400 text-yellow-400' : 'text-slate-300'}`} 
                  />
                ))}
              </div>
              
              <p className="text-slate-700 mb-8 relative z-10 leading-relaxed italic">
                "{testimonial.review}"
              </p>
              
              <div className="flex items-center gap-4 relative z-10 border-t border-slate-100 pt-6">
                <div className="w-12 h-12 bg-primary-100 text-primary-700 font-bold flex items-center justify-center rounded-full">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{testimonial.name}</h4>
                  <p className="text-sm text-slate-500">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
