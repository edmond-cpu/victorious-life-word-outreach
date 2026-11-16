import { FaEyeLowVision } from 'react-icons/fa6'
import PageBanner from '../components/PageBanner'
import './about.css'
import { FaRocket, FaLowVision, FaHeart } from 'react-icons/fa'
export default function About() {
  return (
    <>
      <PageBanner title="About Us" image="/images/about-banner.jpg" />

      <section className="about-intro">
          <div className="about-text">
            <p className="about-label" style={{color: '#d31a1a', letterSpacing: '10px', marginBottom: '15px'}}>OUR CHURCH</p>
            <h2>Victorious Life World Outreach Inc.</h2>
            <p>
            Welcome to Victorious Life World Outreach Inc.
              A Place of Faith, Love, Hope and Transformation.
              Victorious Life World Outreach Inc. is a Christ-centered ministry committed to spreading the love of God, preaching the undiluted Word of God, and transforming lives through the power of Jesus Christ.
              We believe that everyone deserves an opportunity to experience God's love, discover their purpose, and grow in their relationship with Him. Our church is a family where people from all walks of life can come together in worship, fellowship, prayer, and spiritual growth.
              Our desire is to raise believers who are rooted in God's Word, empowered by the Holy Spirit, and equipped to make a positive impact in their communities and the world.
            </p>
          </div>

          <img src="/images/section2.jpg" alt="Our church building" />
        </section>

        <section className="about-cards">
            <div className="about-card">
              <FaRocket/>
              <h3>Our Mission</h3>
              <p>To preach the Gospel of Jesus Christ, win souls for the Kingdom, nurture spiritual growth, strengthen families, and empower individuals to live victorious and purposeful lives through faith in God.</p>
            </div>

             <div className="about-card">
              <FaLowVision/>
              <h3>Our Vision</h3>
              <p>To raise a generation of victorious believers who live according to God's Word, walk in His purpose, and become agents of positive transformation in their families, communities, and the world.</p>
            </div>

              <div className="about-card">
                <FaHeart style={{display: 'grid', justufyContent: 'center', color: '#ff4d4d'}}/>
                <h3>Our Values</h3>
                  <p>
                    <li>
                       Faith: Building our lives on the promises and teachings of God's Word.
                      Love: Demonstrating the unconditional love of Christ to everyone.
                    </li>
                  </p>
              </div>
          </section>

              <section className="about-quote">
                <p className="quote-label">OUR FOUNDATION</p>
                  <h2>Jesus Christ</h2>
                  <p className="quote-text">"The same yesterday, today and forever."</p>
                  <p className="quote-ref"><b>Hebrews 13:8</b></p>
            </section>


    </>
  )
}