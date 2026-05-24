import Link from "next/link";
import { Stethoscope } from "lucide-react";

export default function Navbar() {
  return (
    <div className="flex flex-col w-full sticky top-0 z-50">
      {/* Top Catchy Bar */}
      <div className="bg-gradient-to-r from-emerald-600 to-emerald-500 text-white py-2 px-4 text-center">
        <a 
          href="tel:9835968333" 
          className="inline-flex items-center gap-2 text-sm md:text-base font-bold hover:underline transition-all"
        >
          <span className="bg-white/20 px-2 py-0.5 rounded text-xs uppercase tracking-wider">Book Now</span>
          Call here to book an appointment: 9835968333
        </a>
      </div>

      <nav className="w-full backdrop-blur-md bg-white/80 dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-emerald-600 p-1.5 rounded-lg group-hover:bg-emerald-700 transition-colors">
            <Stethoscope className="w-6 h-6 text-white" />
          </div>
          <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-white">
            Dr. Ganesh<span className="text-emerald-600">.</span>
          </span>
        </Link>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-300">
          <Link href="#about" className="hover:text-emerald-600 transition-colors">About</Link>
          <Link href="#videos" className="hover:text-emerald-600 transition-colors">Videos</Link>
          <Link href="#testimonials" className="hover:text-emerald-600 transition-colors">Testimonials</Link>
        </div>

        <a
          href="tel:9835968333"
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2 rounded-full text-sm font-medium transition-colors shadow-sm shadow-emerald-600/20"
        >
          Book Appointment
        </a>
      </div>
    </nav>
    </div>
  );
}
