import { Header } from "./components/layout/Header";
import { Hero } from "./sections/Hero";
import { Features } from "./sections/Features";
import { Stats } from "./sections/Stats";
import { Integration } from "./sections/Integration";
import { FeatureRows } from "./sections/FeatureRows";
import { CaseStudies } from "./sections/CaseStudies";
import { Enterprise } from "./sections/Enterprise";
import { Trust } from "./sections/Trust";
import { RealStories } from "./sections/RealStories";
import { Footer } from "./components/layout/Footer";

function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-indigo-100 selection:text-indigo-900">
      <Header />
      <main>
        <Hero />
        <Features />
        <Stats />
        <Integration />
        <FeatureRows />
        <CaseStudies />
        <Enterprise />
        <Trust />
        <RealStories />
      </main>
      <Footer />
    </div>
  );
}

export default App;
