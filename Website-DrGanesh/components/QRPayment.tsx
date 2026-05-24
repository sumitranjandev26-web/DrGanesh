import Image from "next/image";
import { QrCode, ShieldCheck } from "lucide-react";

export default function QRPayment() {
  return (
    <section className="py-16 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
      <div className="container mx-auto px-4 max-w-4xl text-center">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4 flex items-center justify-center gap-3">
          <QrCode className="text-emerald-600 w-8 h-8" />
          Quick & Secure Payment
        </h2>
        <p className="text-slate-600 dark:text-slate-400 mb-10 max-w-xl mx-auto">
          For online consultations or direct clinic payments, please scan the UPI QR code below using any supported payment app.
        </p>

        <div className="bg-slate-50 dark:bg-slate-800/50 rounded-3xl p-8 md:p-12 border border-slate-100 dark:border-slate-800 shadow-sm inline-block w-full max-w-md">
          <div className="bg-white p-4 rounded-2xl shadow-sm mb-6 inline-block w-full aspect-square relative border border-slate-200">
            {/* The actual placeholder QR image */}
            <div className="absolute inset-0 m-4 border-2 border-dashed border-slate-300 rounded-xl flex items-center justify-center flex-col gap-2 overflow-hidden bg-slate-50 group">
              <Image 
                src="/qr-code.png" 
                alt="Payment QR Code" 
                fill
                className="object-contain p-2 z-10"
              />
              {/* Fallback styling shown if image is missing but it's physically required in public/qr-code.png */}
            </div>
          </div>
          
          <div className="flex items-center justify-center gap-2 text-emerald-700 dark:text-emerald-400 font-medium bg-emerald-50 dark:bg-emerald-900/30 py-2 px-4 rounded-full text-sm">
            <ShieldCheck className="w-5 h-5" />
            Verified Medical Merchant
          </div>
        </div>
      </div>
    </section>
  );
}
