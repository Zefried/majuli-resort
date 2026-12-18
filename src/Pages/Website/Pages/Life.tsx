import LifeAtMajuli from "../Components/LifeSection";
import Seo from "../Components/Seo";
import Footer from "../Layout/footer";
import Header from "../Layout/header";

const Life = () => (
  <div className="website">
    <Seo
      title="Life and Culture in Majuli | Polo Lolad Resort"
      description="Experience Majuli's river life, Sattriya traditions, mask making, village evenings, and natural beauty while staying at Polo Lolad Resort."
    />
    <Header />
    <LifeAtMajuli />
    <Footer />
  </div>
);

export default Life;
