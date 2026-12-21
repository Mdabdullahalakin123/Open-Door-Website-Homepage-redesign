import TopBar from './components/TopBar'
import Header from './components/Header'
import Hero from './components/Hero'
import Products from './components/Products'
import Team from './components/Team'
import DesignCenter from './components/DesignCenter'
import WhyChooseUs from './components/WhyChooseUs'
import Reviews from './components/Reviews'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <TopBar />
      <Header />
      <main id="top" className="[&>section+section]:border-t [&>section+section]:border-neutral-300">
        <Hero />
        <Products />
        <Team />
        <DesignCenter />
        <WhyChooseUs />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </>
  )
}