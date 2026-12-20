import { useCallback, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Gallery3D } from './components/Gallery3D';
import { StoryDetail } from './components/StoryDetail';
import { PortfolioHub } from './components/PortfolioHub';
import { BookingModal } from './components/BookingModal';
import { WhatsAppButton } from './components/WhatsAppButton';
import { STORIES } from './data/portfolio';

export default function App() {
  const [view, setView] = useState('gallery'); // 'gallery' | 'portfolio' | 'detail'
  const [scrollTarget, setScrollTarget] = useState(null);
  const [storyIdx, setStoryIdx] = useState(0);
  const [flyOrigin, setFlyOrigin] = useState(null);
  const [focusTrigger, setFocusTrigger] = useState(0);
  const [introDone, setIntroDone] = useState(false);

  const [bookingState, setBookingState] = useState({
    open: false,
    presetType: null,
    presetNotes: '',
  });

  const handleOpenStory = useCallback((idx, originRect) => {
    setStoryIdx(idx);
    setFlyOrigin(originRect || null);
    setView('detail');
  }, []);

  const handleBackToGallery = useCallback(() => {
    if (view === 'gallery') return;
    setView('gallery');
    setFocusTrigger((n) => n + 1);
  }, [view]);

  const handleOpenPortfolio = useCallback((target = null) => {
    setScrollTarget(target);
    setView('portfolio');
  }, []);

  const handleOpenBooking = useCallback((presetType = null, presetNotes = '') => {
    setBookingState({ open: true, presetType, presetNotes });
  }, []);

  const handleCloseTopModal = useCallback(() => {
    if (bookingState.open) {
      setBookingState((prev) => ({ ...prev, open: false }));
      return true;
    }
    return false;
  }, [bookingState.open]);

  return (
    <>
      <Navbar
        isOverlayOpen={view !== 'gallery'}
        introDone={introDone}
        onBackToGallery={handleBackToGallery}
        onOpenPortfolio={handleOpenPortfolio}
        onOpenBooking={handleOpenBooking}
      />

      <Gallery3D
        view={view}
        lastStoryIdx={storyIdx}
        focusTrigger={focusTrigger}
        onIntroComplete={() => setIntroDone(true)}
        onOpenStory={handleOpenStory}
        onOpenPortfolio={handleOpenPortfolio}
        onOpenBooking={handleOpenBooking}
        onCloseTopModalOrDrawer={handleCloseTopModal}
      />

      <StoryDetail
        open={view === 'detail'}
        storyIdx={storyIdx}
        flyOrigin={flyOrigin}
        onSelectStory={handleOpenStory}
        onBookStyle={(cat, notes) => handleOpenBooking(cat, notes)}
      />

      <PortfolioHub
        open={view === 'portfolio'}
        scrollTarget={scrollTarget}
        onSelectStory={handleOpenStory}
        onOpenBooking={handleOpenBooking}
      />

      <BookingModal
        open={bookingState.open}
        presetType={bookingState.presetType}
        presetNotes={bookingState.presetNotes}
        onClose={() => setBookingState((prev) => ({ ...prev, open: false }))}
      />

      <WhatsAppButton
        introDone={introDone}
        hidden={bookingState.open}
        storyTitle={view === 'detail' ? STORIES[storyIdx]?.title : null}
      />
    </>
  );
}
