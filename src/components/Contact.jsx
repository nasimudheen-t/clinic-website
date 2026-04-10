import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <span className="text-primary-600 font-bold tracking-wider text-sm uppercase mb-2 block">Contact Us</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">We're Here for You</h2>
            <p className="text-slate-600 mb-10">
              Have a question or need to schedule an appointment? Reach out to us using any of the methods below. We look forward to assisting you.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                <div className="w-12 h-12 bg-primary-50 text-primary-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Clinic Address</h4>
                  <p className="text-slate-600">123 Health Avenue, MG Road,<br/>Kochi, Kerala 682016</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                <div className="w-12 h-12 bg-primary-50 text-primary-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Phone & WhatsApp</h4>
                  <p className="text-slate-600">+91 98765 43210</p>
                  <p className="text-slate-500 text-sm mt-1">Available for calls and messages</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                <div className="w-12 h-12 bg-primary-50 text-primary-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Working Hours</h4>
                  <p className="text-slate-600">Monday - Saturday: 9:00 AM - 7:00 PM</p>
                  <p className="text-slate-500 text-sm mt-1">Sunday: Closed</p>
                </div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="bg-slate-100 rounded-3xl overflow-hidden h-[400px] lg:h-auto shadow-inner relative border border-slate-200">
            {/* Embed Google Map iframe here. Using a placeholder for styling, standard Kochi coordinates */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125745.31296656738!2d76.22384976722212!3d9.982677519961623!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080d514abec6bf%3A0xbd582caa5844192!2sKochi%2C%20Kerala!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full"
              title="Clinic Location"
            ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
