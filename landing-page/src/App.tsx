import { CompareSection } from './sections/CompareSection'
import { Footer } from './sections/Footer'
import { HeroSection } from './sections/HeroSection'
import { ImageSection } from './sections/ImageSection'
import { Nav } from './sections/Nav'
import { Notes } from './sections/Notes'
import { QuickStart } from './sections/QuickStart'
import { SpecsSection } from './sections/SpecsSection'
import { Upkeep } from './sections/Upkeep'
import { Usage } from './sections/Usage'

export default function App() {
  return (
    <>
      <Nav />
      <main id="main">
        <HeroSection />
        <QuickStart />
        <SpecsSection />
        <CompareSection />
        <ImageSection />
        <Usage />
        <Upkeep />
        <Notes />
      </main>
      <Footer />
    </>
  )
}
