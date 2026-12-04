import { useCallback, useState } from 'react';
import { BookingDrawer } from './components/BookingDrawer';
import { BridalShowcaseSection } from './components/BridalShowcaseSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LookbookSection } from './components/LookbookSection';
import { ServiceMenuSection } from './components/ServiceMenuSection';
import { STUDIO_CONFIG } from './config/studioConfig';

export default function App() {
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([]);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const handleOpenBooking = useCallback(() => {
    setIsBookingOpen(true);
  }, []);

  const handleCloseBooking = useCallback(() => {
    setIsBookingOpen(false);
  }, []);

  const handleSelectServiceFromMenu = useCallback((serviceId: string) => {
    setSelectedServiceIds((prev) =>
      prev.includes(serviceId) ? prev : [...prev, serviceId]
    );
    setIsBookingOpen(true);
  }, []);

  const handleAddService = useCallback((serviceId: string) => {
    setSelectedServiceIds((prev) =>
      prev.includes(serviceId) ? prev : [...prev, serviceId]
    );
  }, []);

  const handleRemoveService = useCallback((serviceId: string) => {
    setSelectedServiceIds((prev) => prev.filter((id) => id !== serviceId));
  }, []);

  const handleBookBridalTrial = useCallback(() => {
    const trialId = STUDIO_CONFIG.bridalShowcase.ctaServiceId;
    setSelectedServiceIds((prev) =>
      prev.includes(trialId) ? prev : [...prev, trialId]
    );
    setIsBookingOpen(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#1A1A1A]">
      <Header
        selectedCount={selectedServiceIds.length}
        onOpenBooking={handleOpenBooking}
      />

      <main>
        <HeroSection onReserveChair={handleOpenBooking} />

        <ServiceMenuSection
          selectedServiceIds={selectedServiceIds}
          onSelectService={handleSelectServiceFromMenu}
          onOpenBooking={handleOpenBooking}
        />

        <BridalShowcaseSection onBookBridalTrial={handleBookBridalTrial} />

        <LookbookSection />
      </main>

      <Footer onBridalInquiry={handleBookBridalTrial} />

      <BookingDrawer
        isOpen={isBookingOpen}
        selectedServiceIds={selectedServiceIds}
        onClose={handleCloseBooking}
        onAddService={handleAddService}
        onRemoveService={handleRemoveService}
      />
    </div>
  );
}
