import {Link} from 'react-router-dom'
import PageBanner from '../components/PageBanner'
import {events} from '../data/events'
import './Events.css'

export default function Events() {
  return (
    <>
      <PageBanner title='EVENTS' image='/images/events-banner.jpg'/>
      <section className="events-section">
        <h2>Upcoming Events</h2>

        <div className="events-list">
          {events.map((event) => (
            <div className="event-row" key={events.id}>
              <div className="date-block">
                <span>{event.day}</span>
                <span>{event.month}</span>
              </div>

              <div className="event-info">
                <h3>{event.title}</h3>
                <p>{event.time}</p>
                <p>{event.location}</p>
              </div>

              <Link to="/contact" className="btn-red">Register</Link>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}