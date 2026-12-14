import Carousel from "../components/carousel";
import Api from "../components/Api";
import Card from "../components/Card";
import Header from "../components/Header";
import Header1 from "../components/Header1";
import Hero from "../components/Hero";
import Text from "../components/Text";
import Footer from "../components/Footer";
import Api2 from "../components/Api2";
import Display from "../components/Display";
import Express from "../components/Express";
import Works from "../components/Works";

const LandingPage = () => {
  return (
    <>
      {/* <Carousel /> */}

      <Header />
      <Header1 />
      <Hero />
      <Text />
      <Api2 />
      <Api />
      {/* <Card /> */}
      <Works />
      <Express />
      <Footer />
      {/* <Display /> */}
    </>
  );
};

export default LandingPage;
