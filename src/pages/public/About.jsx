
import {
    Target,
    Eye,
    Users,
    Lightbulb,
    Megaphone,
    Handshake,
  } from 'lucide-react'
  
  const services = [
    {
      icon: Megaphone,
      title: 'Event Activation',
      description:
        'Engaging event experiences and brand activation activities.',
    },
    {
      icon: Users,
      title: 'Brand Engagement',
      description:
        'Creating meaningful connections between brands and audiences.',
    },
    {
      icon: Handshake,
      title: 'Distribution',
      description:
        'Supporting brand distribution and promotional activities.',
    },
  ]
  
  function About() {
    return (
      <section className="about-page">
  
        {/* Page Heading */}
        <div className="about-hero">
  
          <span className="section-label">WHO WE ARE</span>
  
          <h1>
            About <span>Sky Tracker</span>
          </h1>
  
          <p>
            We believe in creating meaningful brand experiences
            through creativity, engagement and effective execution.
          </p>
  
        </div>
  
        {/* Company Introduction */}
        <div className="about-intro">
  
          <div className="about-intro-content">
  
            <span className="section-label">
              OUR COMPANY
            </span>
  
            <h2>
              Turning Ideas Into
              <span> Experiences.</span>
            </h2>
  
            <p>
              Sky Tracker Limited focuses on event activation,
              brand engagement and distribution activities.
              Our goal is to help brands connect with their
              audiences through effective communication
              and execution.
            </p>
  
            <p>
              We believe that every brand has a story worth
              sharing, and every successful campaign begins
              with a clear vision and a dedicated team.
            </p>
  
          </div>
  
          <div className="about-highlight">
  
            <Lightbulb size={42} />
  
            <h3>
              Creativity Meets Execution
            </h3>
  
            <p>
              Building memorable experiences through thoughtful
              planning and practical execution.
            </p>
  
          </div>
  
        </div>
  
        {/* Mission and Vision */}
        <div className="about-values">
  
          <div className="value-card">
  
            <div className="value-icon">
              <Target size={28} />
            </div>
  
            <h3>Our Mission</h3>
  
            <p>
              To support brands through creative activation,
              meaningful engagement and effective distribution.
            </p>
  
          </div>
  
          <div className="value-card">
  
            <div className="value-icon">
              <Eye size={28} />
            </div>
  
            <h3>Our Vision</h3>
  
            <p>
              To build lasting brand experiences through
              innovation, commitment and collaboration.
            </p>
  
          </div>
  
        </div>
  
        {/* Services */}
        <div className="about-services">
  
          <div className="services-heading">
            <span className="section-label">
              WHAT WE DO
            </span>
  
            <h2>
              Our <span>Services</span>
            </h2>
          </div>
  
          <div className="services-grid">
  
            {services.map((service) => {
  
              const Icon = service.icon
  
              return (
                <div className="service-card" key={service.title}>
  
                  <div className="service-icon">
                    <Icon size={28} />
                  </div>
  
                  <h3>{service.title}</h3>
  
                  <p>{service.description}</p>
  
                </div>
              )
            })}
  
          </div>
  
        </div>
  
      </section>
    )
  }
  
  export default About
  