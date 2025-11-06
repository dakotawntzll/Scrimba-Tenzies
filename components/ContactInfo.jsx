  export default function ContactInfo() {
    return (
      <section className="contact-info">
          <header>
              <img src="/images/profile-pic.png"alt="A drawing of Dakota" className="profile-img"/>
          </header>
          <div className="inner-container">
              <h1>Dakota Wentzell</h1>
              <h2>Frontend Developer</h2>
              <p>dakotawntzll.com</p>
              <a href="#" className="btn">
                  <img src="/images/Mail.png" alt="Email Icon"/>
                  <span>Email</span>
              </a>
          </div>
      </section>
    )
  }