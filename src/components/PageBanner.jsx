import { Link } from 'react-router-dom'
import './PageBanner.css'
// import { FaGreaterThan } from 'react-icons/fa' <FaGreaterThan/>


export default function PageBanner ({title, image}) {
  return(
      <section className='page-banner' style={{backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${image}`,
        }}>
        <h1>{title}</h1>
        <p className='breadcrumb'><Link to="/">Home</Link> {title} </p>

      </section>
  )
}