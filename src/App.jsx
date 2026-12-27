import useReveal from './hooks/useReveal'
import TopBar from './components/TopBar'
import Header from './components/Header'
import Hero from './components/Hero'
import Products from './components/Products'
import Team from './components/Team'
import DesignCenter from './components/DesignCenter'
import WhyChooseUs from './components/WhyChooseUs'
import Reviews from './components/Reviews'
import LinkBand from './components/LinkBand'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  useReveal()

  return (
    <>
      {/* স্ক্রল-প্রগতির লাল রেখা */}
      <div
        id="scroll-progress"
        aria-hidden="true"
        className="fixed left-0 top-0 z-[60] h-[3px] w-full origin-left scale-x-0 bg-brand"
      />
      <TopBar />
      <Header />
      <main id="top" className="[&>section+section]:border-t [&>section+section]:border-neutral-300">
        <Hero />
        <Products />
        <Team />
        <DesignCenter />
        <WhyChooseUs />
        <Reviews />
        <LinkBand />
        <Contact />
      </main>
      <Footer />
    </>
  )
}