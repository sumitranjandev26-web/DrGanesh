"use client";

import { useState } from "react";
import { Send, Calendar, User, Phone } from "lucide-react";

export default function AppointmentForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: ""
  });

  const WHATSAPP_NUMBER = "919036088114"; // Format: CountryCode + Number (without '+')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hello Dr. Ganesh, I would like to book an appointment.\n\n*Name:* ${formData.name}\n*Phone:* ${formData.phone}\n*Preferred Date:* ${formData.date}`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, '_blank');
  };

  return (
    <section id="book" className="py-20 relative">
      <div className="container mx-auto px-4 max-w-lg">
        <div className="relative overflow-hidden bg-white dark:bg-slate-800 rounded-3xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-700 p-8 grayscale opacity-60 pointer-events-none">
          {/* Construction Overlay Label */}
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-slate-100/20 backdrop-blur-[1px] pointer-events-auto">
            <div className="bg-amber-100 text-amber-800 px-6 py-3 rounded-full font-bold shadow-lg border-2 border-amber-300 transform -rotate-2 flex items-center gap-2">
               🚧 Feature Under Construction
            </div>
            <p className="mt-4 text-slate-800 font-semibold px-4 text-center">
              WhatsApp Booking is currently being upgraded. <br/>
              Please call <strong>9835968333</strong> instead.
            </p>
          </div>

          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Book Appointment</h2>
            <p className="text-slate-600 dark:text-slate-400">Schedule your visit quickly via WhatsApp</p>
          </div>

          <form className="space-y-5">
            <div className="space-y-1.5">
              <label htmlFor="name" className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2">
                <User className="w-4 h-4 text-emerald-600" /> Full Name
              </label>
              <input
                type="text"
                id="name"
                disabled
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:outline-none dark:text-white"
                placeholder="John Doe"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="phone" className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-600" /> Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                disabled
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:outline-none dark:text-white"
                placeholder="+91 98765 43210"
              />
            </div>

            <button
              type="button"
              disabled
              className="w-full bg-slate-300 text-slate-500 font-semibold py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2 mt-4 cursor-not-allowed"
            >
              <Send className="w-5 h-5" /> Book via WhatsApp (Coming Soon)
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
