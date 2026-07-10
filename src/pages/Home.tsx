import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Hero from '../components/home/Hero';
import WhoWasLalDed from '../components/about/WhoWasLalDed';
import AboutAwards from '../components/home/AboutAwards';
import AwardCategories from '../components/awards/AwardCategories';
// import Awardees from '../components/awards/Awardees';
import BookLaunch from '../components/home/BookLaunch';
import AboutAuthor from '../components/home/AboutAuthor';
import EventInfo from '../components/home/EventInfo';
import VisionMission from '../components/about/VisionMission';
import NewsUpdates from '../components/home/NewsUpdates';
import ContactFormMap from '../components/contact/ContactFormMap';
import BannerModal from '../components/ui/BannerModal';

export default function Home() {
  return (
    <>
      <BannerModal />
      <Navbar />
      <main>
        {/* SECTION 1 */}
        <Hero />
        
        {/* SECTION 2 */}
        <WhoWasLalDed />
        
        {/* SECTION 3 */}
        <AboutAwards />
        
        {/* SECTION 4 */}
        <AwardCategories />
        
        {/* SECTION 5 - Hidden until actual details arrive */}
        {/* <Awardees /> */}
        
        {/* SECTION 6 */}
        <BookLaunch />
        
        {/* SECTION 7 */}
        <AboutAuthor />
        
        {/* SECTION 8 */}
        <EventInfo />
        
        {/* SECTION 9 */}
        <VisionMission />
        
        {/* SECTION 10 */}
        <NewsUpdates />
        
        {/* SECTION 11 */}
        <ContactFormMap />
      </main>
      <Footer />
    </>
  );
}
