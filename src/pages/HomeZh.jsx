import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Pipeline from '../components/Pipeline'
import Features from '../components/Features'
import Results from '../components/Results'
import VideoSection from '../components/VideoSection'
import Footer from '../components/Footer'

export default function HomeZh() {
  return (
    <div className="min-h-screen bg-dark-900 grid-bg">
      <Navbar lang="zh" />
      <Hero lang="zh" />
      <Pipeline lang="zh" />
      <Features lang="zh" />
      <Results lang="zh" />
      <VideoSection lang="zh" />
      <Footer lang="zh" />
    </div>
  )
}
