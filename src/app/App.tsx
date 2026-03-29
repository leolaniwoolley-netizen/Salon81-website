import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
import { WhyChooseUs } from "./components/WhyChooseUs";
import { Team } from "./components/Team";
import { Testimonials } from "./components/Testimonials";
import { Boutique } from "./components/Boutique";
import { Contact } from "./components/Contact";
import { Header } from "./components/Header";

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <Services />
      <WhyChooseUs />
      <Team />
      <Testimonials />
      <Boutique />
      <Contact />
    </div>
  );
}

export default App;
