import PageBanner from '../components/PageBanner'
import './PrayerRequest.css'

export default function PrayerRequest() {
  return (
    <>
      <PageBanner title="Prayer Request" image="/images/prayerrequest-banner.jpg" />

      <section className="prayer-section">
        <form
          className="contact-form"
          action="https://formspree.io/f/mzerbkwr"
          method="POST"
        >
          <h2>Submit a Prayer Request</h2>
          <p>We believe in the power of prayer. Share your request with us and our prayer team will be lifting you up.</p>

          <input type="text" name="name" placeholder="Full name" required />
          <input type="tel" name="phone" placeholder="Phone number" required />
          <input type="email" name="email" placeholder="Email address" required/>
          <textarea name="request" placeholder="Tell us how we can pray for you" rows="5" required></textarea>

          <label className="checkbox-row">
            <input type="checkbox" name="anonymous" value="yes" />
            Keep my request anonymous
          </label>

          <button type="submit" className="btn-red">Submit Prayer Request</button>
        </form>

        <div className="prayer-verse">
          <p>"The effective, fervent prayer of a righteous man avails much."</p>
          <span>James 5:16</span>
        </div>
      </section>
    </>
  )
}