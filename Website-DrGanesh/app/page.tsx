import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import VideoHub from "@/components/VideoHub";
import AppointmentForm from "@/components/AppointmentForm";
import QRPayment from "@/components/QRPayment";
import Testimonials from "@/components/Testimonials";
import WhatsAppFAB from "@/components/WhatsAppFAB";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <VideoHub />
      <Testimonials />
      <AppointmentForm />
      <QRPayment />
      <Footer />
      <WhatsAppFAB />
    </main>
  );
}
