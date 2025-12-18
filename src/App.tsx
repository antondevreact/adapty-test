import Hero from "./components/Hero";
import TrustedBy from "./components/TrustedBy";
import HelpTeam from "./components/HelpTeam";
import Stats from "./components/Stats";
import SDKIntegration from "./components/SDKIntegration";
import PlatformCards from "./components/PlatformCards";
import PaywallSection from "./components/PaywallSection";
import Testimonials from "./components/Testimonials";
import Enterprise from "./components/Enterprise";
import Awards from "./components/Awards";
import CaseStudies from "./components/CaseStudies";
import Footer from "./components/Footer";
import Header from "./components/Header";

const App = () => {
  return (
    <div className="min-h-screen bg-[rgb(248,244,242)] text-slate-900">
      <Header />
      <main className="flex flex-col gap-0">
        <Hero />
        <TrustedBy />
        <HelpTeam />
        <Stats />
        <SDKIntegration />
        <PlatformCards />
        <PaywallSection />
        <Testimonials />
        <Enterprise />
        <Awards />
        <CaseStudies />
      </main>
      <Footer />
    </div>
  );
};

export default App;
