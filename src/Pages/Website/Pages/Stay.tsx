import StaySection from "../Components/StaySection";
import Seo from "../Components/Seo";
import Footer from "../Layout/footer";
import Header from "../Layout/header";

const Stay = () => (
  <div className="website">
    <Seo
      title="Cottages and Stay in Majuli | Polo Lolad Resort"
      description="Explore thatched cottages at Polo Lolad Resort in Majuli, Assam. Find cottage details, amenities, and contact us about availability and rates."
    />
    <Header />
    <main>
      <StaySection />
    </main>
    <Footer />
  </div>
);

export default Stay;
