import { PlayCircle } from "lucide-react";

export default function VideoHub() {
  const videos = [
    {
      id: "keraH0Q-zPc",
      title: "Essential Homeopathy Tips (Part 1)"
    },
    {
      id: "Sr3HcP3j9fU", 
      title: "Essential Homeopathy Tips (Part 2)"
    },
    {
      id: "yrOX1Qhc-D4", 
      title: "Essential Homeopathy Tips (Part 3)"
    },
    {
      id: "v-oa8JmH4Wo", 
      title: "Essential Homeopathy Tips (Part 4)"
    }
  ];

  return (
    <section id="videos" className="py-20 bg-slate-50 dark:bg-slate-900/50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4 flex items-center justify-center gap-3">
            <PlayCircle className="text-emerald-600 w-8 h-8" />
            Educational Video Hub
          </h2>
          <p className="text-slate-600 dark:text-slate-400">
            Learn more about homeopathic treatments and health tips directly from Dr. Ganesh on our YouTube channel.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {videos.map((vid, index) => (
            <div key={index} className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-slate-100 dark:border-slate-700">
              <div className="relative pt-[56.25%] w-full bg-slate-200 dark:bg-slate-700">
                <iframe
                  className="absolute top-0 left-0 w-full h-full"
                  src={`https://www.youtube.com/embed/${vid.id}`}
                  title={vid.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-slate-900 dark:text-white line-clamp-2">
                  {vid.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
