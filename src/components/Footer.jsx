const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-primary-500 rounded-md flex items-center justify-center text-white font-bold text-lg">
                CP
              </div>
              <h2 className="font-heading font-bold text-xl text-white">CarePlus Clinic</h2>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              Providing compassionate, expert, and state-of-the-art medical care to the local community in Kochi.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="hover:text-primary-400 transition-colors text-sm">Home</a></li>
              <li><a href="#services" className="hover:text-primary-400 transition-colors text-sm">Our Services</a></li>
              <li><a href="#about" className="hover:text-primary-400 transition-colors text-sm">About Doctor</a></li>
              <li><a href="#testimonials" className="hover:text-primary-400 transition-colors text-sm">Patient Reviews</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold mb-6">Services</h4>
            <ul className="space-y-3">
              <li className="text-sm text-slate-400">General Checkup</li>
              <li className="text-sm text-slate-400">Dental Care</li>
              <li className="text-sm text-slate-400">Pediatric Care</li>
              <li className="text-sm text-slate-400">Lab Diagnostics</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-6">Get in Touch</h4>
            <ul className="space-y-3">
              <li className="text-sm">MG Road, Kochi, Kerala</li>
              <li className="text-sm">+91 98765 43210</li>
              <li className="text-sm">Mon-Sat: 9AM - 7PM</li>
            </ul>
          </div>

        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} CarePlus Clinic. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-slate-500 hover:text-white transition-colors text-sm">Privacy Policy</a>
            <a href="#" className="text-slate-500 hover:text-white transition-colors text-sm">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
