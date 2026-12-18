import ExploreMajuli from "../Components/ExploreSection";
import Seo from "../Components/Seo";
import Footer from "../Layout/footer";
import Header from "../Layout/header";

const Explore = () => (
  <div className="website">
    <Seo
      title="Explore Majuli Island | Polo Lolad Resort"
      description="Plan a Majuli island visit with boat rides, village walks, Brahmaputra river views, and cultural sites such as Kamalabari and Samaguri Satras."
    />
    <Header />
    <ExploreMajuli />
    <Footer />
  </div>
);

export default Explore;
