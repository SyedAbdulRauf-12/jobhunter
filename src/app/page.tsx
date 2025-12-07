import Header from "../../components/header";
import SourcesSection from "../../components/SourcesSection";
import FeaturesSection from "../../components/FeaturesSection";
import Hero from "../../components/Hero";
import Footer from "../../components/Footer";

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-200 font-sans selection:bg-white selection:text-black flex flex-col">
      {/* Font Import for that Noir Typewriter look */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Special+Elite&family=Inter:wght@300;400;600&display=swap');
        .font-noir { font-family: 'Special Elite', cursive; }
        .font-body { font-family: 'Inter', sans-serif; }
      `}</style>

      <Header />
      
      <main className="flex-1 flex flex-col">
        <Hero />
        <SourcesSection />
        <FeaturesSection />
      </main>

      <Footer />
    </div>
  );
};

export default LandingPage;