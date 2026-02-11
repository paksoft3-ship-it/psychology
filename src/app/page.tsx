import Hero from '@/components/Hero';
import TrustStrip from '@/components/TrustStrip';
import Services from '@/components/Services';
import Process from '@/components/Process';
import DoctorProfile from '@/components/DoctorProfile';

export default function Home() {
  return (
    <main className="flex-1 w-full">
      <Hero />
      <TrustStrip />
      <Services />
      <Process />
      <DoctorProfile />
    </main>
  );
}
