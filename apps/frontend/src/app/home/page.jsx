'use client';
import HeroSection from '@/components/Home/HeroSection';
import PromoSection from '@/components/Home/PromoSection/PromoSection';
import ProtectedRoute from '@/components/Auth/ProtectedRoute';

export default function Home() {
  return (
    <ProtectedRoute>
      <div>
        <HeroSection />
        <PromoSection />
      </div>
    </ProtectedRoute>
  );
}
