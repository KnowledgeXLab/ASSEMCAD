import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Pipeline from '../components/Pipeline'
import Features from '../components/Features'
import Results from '../components/Results'
import VideoSection from '../components/VideoSection'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-dark-900 grid-bg">
      <Navbar lang="en" />
      <Hero lang="en" />
      <Pipeline lang="en" />
      <Features lang="en" />
      <Results lang="en" />
      <VideoSection lang="en" />
      <Footer lang="en" />
    </div>
  )
}
