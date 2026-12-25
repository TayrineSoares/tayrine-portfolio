import Header from "../components/Header";
import Hero from "../components/Hero";
import Timeline from "../components/Timeline";
import VennSection from "../components/VennSection";
import Projects from "../components/Projects";
import Community from "../components/Community";
import FridgeDoor from "../components/FridgeDoor";
import Footer from "../components/Footer";
import SectionDivider from "../components/SectionDivider";

const Home = () => (
  <>
    <Header />
    <main>
      <Hero />
      <SectionDivider />
      <Timeline />
      <SectionDivider />
      <VennSection />
      <SectionDivider />
      <Projects />
      <SectionDivider />
      <Community />
      <FridgeDoor />
    </main>
    <Footer />
  </>
);

export default Home;
