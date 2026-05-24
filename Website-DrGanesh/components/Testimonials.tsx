import { Star } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Rahul M.",
      text: "Dr. Ganesh's treatment completely cured my chronic migraine within a few months of treatment. Highly recommended approach to holistic healing.",
      rating: 5
    },
    {
      name: "Sneha P.",
      text: "The medicines are natural without any side effects. My child's immunity has significantly improved since we started consulting here.",
      rating: 5
    },
    {
      name: "Amit S.",
      text: "Professional, patient, and very precise diagnosis. The online consultation over WhatsApp made follow-ups incredibly easy.",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-emerald-50 dark:bg-emerald-900/10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Patient Success Stories</h2>
          <p className="text-slate-600 dark:text-slate-400">Hear directly from those who have experienced true holistic healing.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testi, i) => (
            <div key={i} className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700 relative">
              <div className="flex gap-1 mb-4 text-amber-400">
                {[...Array(testi.rating)].map((_, idx) => (
                  <Star key={idx} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="text-slate-700 dark:text-slate-300 italic mb-6 leading-relaxed">
                "{testi.text}"
              </p>
              <div className="font-semibold text-slate-900 dark:text-white">
                — {testi.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
