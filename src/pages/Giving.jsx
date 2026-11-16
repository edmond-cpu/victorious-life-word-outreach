import { FaUniversity, FaChurch } from 'react-icons/fa'
import PageBanner from '../components/PageBanner'
import { givingWays } from '../data/giving'
import './Giving.css'

const icons = {
  bank: <FaUniversity />,
  person: <FaChurch />,
}

export default function Giving() {
  return (
    <>
      <PageBanner title="Giving" image="/images/giving-banner.jpg" />

      <section className="giving-section">
        <div className="giving-intro">
          <p className="giving-label">YOUR GIVING</p>
          <h2>Makes a Difference</h2>
          <p>
            Your giving supports the work and mission of Victorious Life World
            Outreach Inc. It helps us reach people with the Gospel, build lives,
            and spread the Word locally and globally.
          </p>
          <a href="#ways-to-give" className="btn-red">Give Now</a>
        </div>

        <div className="giving-ways" id="ways-to-give">
          <h3>Ways to Give</h3>

          {givingWays.map((way) => (
            <div className="giving-card" key={way.id}>
              <div className="giving-icon">{icons[way.icon]}</div>
              <div>
                <h4>{way.title}</h4>
                {way.lines.map((line, index) => (
                  <p key={index}>{line}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="giving-verse">
        <p className="verse-text">
          "Each one must give as he has decided in his heart, not reluctantly or
          under compulsion, for God loves a cheerful giver."
        </p>
        <p className="verse-ref">2 Corinthians 9:7</p>
      </section>
    </>
  )
}