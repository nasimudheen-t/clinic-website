const WhatsAppFloat = () => {
  const WHATSAPP_NUMBER = "919876543210"; 
  const WHATSAPP_MESSAGE = encodeURIComponent("Hi, I would like to book an appointment at CarePlus Clinic.");

  return (
    <a 
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-success-500 text-white rounded-full p-4 shadow-lg pulse-whatsapp hover:scale-110 transition-transform duration-300 flex items-center justify-center group"
      aria-label="Chat on WhatsApp"
    >
      <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" className="w-8 h-8" />
      
      {/* Tooltip */}
      <span className="absolute -top-12 right-0 bg-slate-900 text-white text-xs font-semibold px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-lg">
        Book Appointment
        {/* Tooltip triangle */}
        <span className="absolute bottom-[-6px] right-6 w-3 h-3 bg-slate-900 rotate-45"></span>
      </span>
    </a>
  );
};

export default WhatsAppFloat;
