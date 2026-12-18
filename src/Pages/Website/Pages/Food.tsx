import FoodDining from "../Components/FoodSection";
import Seo from "../Components/Seo";
import Footer from "../Layout/footer";
import Header from "../Layout/header";

const Food = () => (
  <div className="website">
    <Seo
      title="Assamese Food and Dining in Majuli | Polo Lolad Resort"
      description="Discover traditional Assamese meals at Polo Lolad Resort, featuring local ingredients, Assamese thali, masor tenga, pitika, and seasonal greens."
    />
    <Header />
    <FoodDining />
    <Footer />
  </div>
);

export default Food;
