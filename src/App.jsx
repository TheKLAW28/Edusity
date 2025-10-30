import About from "./components/About";
import Campus from "./components/Campus";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Programs from "./components/Programs";
import Testimonials from "./components/Testimonials";
import Title from "./components/Title";
import "./index.css";

const App = () => {
  return (
    <div className="main">
      <Navbar />
      <Hero />
      <Title title={"Our Program"} sub_title={"What We Offer"} />
      <Programs />
      <About />
      <Title title={"Gallery"} sub_title={"Campus Photos"} />
      <Campus />
      <Title title={"What Students Say"} sub_title={"TESTIMONIALS"} />
      <Testimonials />
      <Title title={"Contact US"} sub_title={"Get In Touch"} />
      <Contact />
      <Footer />
    </div>
  );
};

export default App;
