const CTA = () => {
  const WHATSAPP_NUMBER = "919876543210"; 
  const WHATSAPP_MESSAGE = encodeURIComponent("Hi CarePlus Clinic, I want to book an appointment.");

  return (
    <section className="py-20 relative overflow-hidden bg-primary-600">
      {/* Decorative SVGs */}
      <div className="absolute top-0 right-0 opacity-10">
        <svg width="404" height="384" fill="none" viewBox="0 0 404 384">
          <defs>
            <pattern id="pattern-circles" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="2" fill="currentColor"></circle>
            </pattern>
          </defs>
          <rect width="404" height="384" fill="url(#pattern-circles)"></rect>
        </svg>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
          Ready to Take Charge of Your Health?
        </h2>
        <p className="text-primary-100 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
          Skip the hassle of calling and waiting. Book your appointment instantly on WhatsApp and get confirmation in minutes.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a 
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-3 bg-success-500 hover:bg-success-400 text-white px-10 py-5 rounded-full font-bold text-lg transition-transform transform hover:-translate-y-1 shadow-lg shadow-success-600/50"
          >
            <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" className="w-6 h-6" />
            Book Your Appointment Today
          </a>
        </div>
        <p className="mt-6 text-primary-200 text-sm">
          Response time: Typically within 5 minutes during working hours.
        </p>
      </div>
    </section>
  );
};

export default CTA;
