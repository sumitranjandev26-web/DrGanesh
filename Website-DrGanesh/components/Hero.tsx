import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgePlus, Clock, ShieldCheck } from "lucide-react";

export default function Hero() {
  return (
    <section id="about" className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-6 pt-4">
            <Image 
              src="/doctor.png" 
              alt="Dr. Ganesh Portrait" 
              width={140} 
              height={140} 
              className="rounded-full shadow-xl shadow-slate-200/50 dark:shadow-slate-900/50 border-4 border-emerald-50 dark:border-slate-900 object-cover w-32 h-32 md:w-[140px] md:h-[140px]"
              priority
            />
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-sm font-medium mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Accepting New Patients
          </div>
          
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-6 leading-tight">
            Holistic Healing Through <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-emerald-400">
              Classical Homeopathy
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Welcome! I am Dr. Ganesh, dedicated to treating the root cause of your ailments rather than just the symptoms. Experience safe, natural, and highly effective homeopathic care.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="tel:9835968333" 
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3.5 rounded-full font-semibold transition-all shadow-lg shadow-emerald-600/30 hover:shadow-emerald-600/50 hover:-translate-y-0.5"
            >
              Book an Appointment <ArrowRight className="w-5 h-5" />
            </a>
            <Link 
              href="#videos" 
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 px-8 py-3.5 rounded-full font-semibold transition-all shadow-sm"
            >
              Watch Educational Videos
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 max-w-5xl mx-auto">
          {[
            {
              icon: BadgePlus,
              title: "Expert Diagnosis",
              desc: "Comprehensive evaluation of physical and mental well-being to pinpoint the root cause."
            },
            {
              icon: ShieldCheck,
              title: "Safe & Natural",
              desc: "Remedies without harsh side effects, completely safe for children and the elderly."
            },
            {
              icon: Clock,
              title: "Chronic Care",
              desc: "Specialized in providing long-term relief for persistent and recurring medical conditions."
            }
          ].map((feature, i) => (
            <div key={i} className="bg-white dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/40 rounded-xl flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{feature.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
