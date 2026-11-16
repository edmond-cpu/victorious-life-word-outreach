import PageBanner from '../components/PageBanner'
import './ImNew.css'

export default function ImNew() {
  return (
    <>
      <PageBanner title="I'm New" image="/images/sermon-banner.jpg" />

      <section className="imnew-section">
        <div className="imnew-intro">
          <h2>Welcome!</h2>
          <p>We'd love to get to know you. Fill out the form below and we'll get in touch.</p>
        </div>

        <form
          className="contact-form imnew-form"
          action="https://formspree.io/f/mgakerwy"
          method="POST"
        >
          <div className="imnew-columns">
            <div className="form-group">
              <h3>Personal Information</h3>
              <input type="text" name="name" placeholder="Full name" required />
              <input type="tel" name="phone" placeholder="Phone number" required />
              <input type="email" name="email" placeholder="Email address" />
              <input type="text" name="address" placeholder="Address" />
            </div>

            <div className="form-group">
              <h3>Additional Information</h3>

              <select name="heard-about-us" required defaultValue="">
                <option value="" disabled>How did you hear about us?</option>
                <option>A friend or family member</option>
                <option>Social media</option>
                <option>Walked by the church</option>
                <option>Other</option>
              </select>

              <select name="department" defaultValue="">
                <option value="" disabled>Interested in joining a department?</option>
                <option>Choir</option>
                <option>Ushering</option>
                <option>Media</option>
                <option>Not sure yet</option>
              </select>

              <textarea name="prayer-request" placeholder="Prayer request (optional)" rows="4"></textarea>
            </div>
          </div>

          <button type="submit" className="btn-red">Submit</button>
        </form>

                <div className="welcome-card">
          <img src="/images/sermon-banner.jpg" alt="Church members welcoming a guest" />
          <div className="welcome-text">
            <h3>We're excited to have you!</h3>
            <p>Together, we can make a difference.</p>
          </div>
        </div>
      </section>
    </>
  )
}