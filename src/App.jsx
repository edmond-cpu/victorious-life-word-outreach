import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import About from './pages/About'
// import Services from './pages/Services'
import Events from './pages/Events'
// import Sermons from './pages/Sermons'
import Giving from './pages/Giving'
import Contact from './pages/Contact'
// import Announcement from './pages/Announcement'
import PrayerRequest from './pages/PrayerRequest'
import ImNew from './pages/ImNew'
import Footer from './components/Footer'

function App() {
  return (
    <div className="App">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        {/* <Route path="/services" element={<Services />} /> */}
        <Route path="/events" element={<Events />} />
        {/* <Route path="/sermons" element={<Sermons />} /> */}
        <Route path="/giving" element={<Giving />} />
        <Route path="/contact" element={<Contact />} />
        {/* <Route path="/announcement" element={<Announcement />} /> */}
        <Route path="/prayer-request" element={<PrayerRequest />} />
        <Route path="/im-new" element={<ImNew />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App