import { Stethoscope } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
      <div className="container mx-auto px-4 text-center">
        <Link href="/" className="inline-flex items-center gap-2 mb-6 opacity-90 hover:opacity-100 transition-opacity">
          <Stethoscope className="w-5 h-5 text-emerald-500" />
          <span className="font-bold text-xl text-white tracking-tight">
            Dr. Ganesh<span className="text-emerald-500">.</span>
          </span>
        </Link>
        <p className="max-w-md mx-auto text-sm text-slate-500 mb-8 leading-relaxed">
          Dedicated to holistic healing and chronic disease management through classical homeopathy principles.
        </p>
        <div className="text-sm text-slate-600">
          © {new Date().getFullYear()} Dr. Ganesh Homeopathy Clinic. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
