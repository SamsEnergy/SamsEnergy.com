import React from "react";

const brandColors = {
  green: "#214C28",
  yellow: "#F2A900",
  white: "#fff",
};

const logoUrl =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEyMCIgdmlld0JveD0iMCAwIDEwMCAxMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CiAgPHBhdGggZD0iTTUwIDEwIEM2MCAxMCA3MCAyMCA3MCAzMCIgc3Ryb2tlPSIjRkJCMDAwIiBzdHJva2Utd2lkdGg9IjUiIGZpbGw9IiNGRkQ5MDAiLz4KICA8cmVjdCB4PSIyMCIgeT0iNDAiIHdpZHRoPSI2MCIgaGVpZ2h0PSI0MCIgZmlsbD0iIzIxNEMyOCIgcng9IjUiLz4KPC9zdmc+";

export default function SamsEnergyLandingPage() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap');
        * {
          box-sizing: border-box;
        }
        body {
          margin: 0;
          font-family: 'Poppins', sans-serif;
          color: ${brandColors.green};
          background: ${brandColors.white};
          scroll-behavior: smooth;
        }
        a {
          text-decoration: none;
          color: inherit;
        }
        header, footer {
          background: ${brandColors.green};
          color: ${brandColors.white};
          text-align: center;
          padding: 1rem 1.5rem;
        }
        header img.logo {
          max-height: 80px;
          margin-bottom: 0.25rem;
        }
        .tagline {
          font-weight: 600;
          font-size: 1.1rem;
          letter-spacing: 0.05em;
        }
        .hero {
          position: relative;
          color: ${brandColors.white};
          text-align: center;
          padding: 7rem 1rem 5rem;
          background: url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1470&q=80') no-repeat center center/cover;
          display: flex;
          flex-direction: column;
          justify-content: center;
          min-height: 80vh;
        }
        .hero::after {
          content: "";
          position: absolute;
          inset: 0;
          background: rgba(33,76,40,0.75);
          z-index: 0;
        }
        .hero-content {
          position: relative;
          z-index: 1;
          max-width: 700px;
          margin: auto;
        }
        .hero h1 {
          font-weight: 700;
          font-size: 2.8rem;
          margin-bottom: 0.5rem;
          line-height: 1.1;
        }
        .hero h2 {
          font-weight: 400;
          font-size: 1.25rem;
          margin-bottom: 2rem;
          font-style: italic;
        }
        .btn-group {
          display: flex;
          justify-content: center;
          gap: 1rem;
          flex-wrap: wrap;
        }
        button.cta {
          background-color: ${brandColors.yellow};
          border: none;
          padding: 0.9rem 2rem;
          font-weight: 600;
          font-size: 1.1rem;
          color: ${brandColors.green};
          cursor: pointer;
          border-radius: 50px;
          transition: background-color 0.3s ease;
        }
        button.cta:hover {
          background-color: #d18a00;
        }
        main {
          max-width: 1200px;
          margin: 3rem auto;
          padding: 0 1rem;
        }
        section {
          margin-bottom: 4rem;
        }
        h2.section-title {
          color: ${brandColors.green};
          font-size: 2rem;
          font-weight: 700;
          margin-bottom: 1rem;
          text-align: center;
        }
        .about p {
          max-width: 700px;
          margin: 0 auto 2rem;
          font-size: 1.15rem;
          line-height: 1.5;
          text-align: center;
        }
        .highlights {
          display: flex;
          justify-content: center;
          gap: 2rem;
          flex-wrap: wrap;
        }
        .highlight {
          background: #e6f0e6;
          border-radius: 12px;
          padding: 1rem 1.5rem;
          width: 180px;
          text-align: center;
          box-shadow: 0 2px 6px rgba(33,76,40,0.15);
        }
        .highlight-icon {
          font-size: 2.5rem;
          margin-bottom: 0.5rem;
          color: ${brandColors.yellow};
        }
        .services {
          display: grid;
          grid-template-columns: repeat(auto-fit,minmax(250px,1fr));
          gap: 2rem;
        }
        .service-card {
          border: 1px solid #ccc;
          border-radius: 14px;
          padding: 1.5rem;
          text-align: center;
          box-shadow: 0 2px 8px rgba(33,76,40,0.1);
          transition: box-shadow 0.3s ease;
          background: #f9fdf9;
        }
        .service-card:hover {
          box-shadow: 0 6px 14px rgba(33,76,40,0.2);
        }
        .service-icon {
          font-size: 3rem;
          color: ${brandColors.green};
          margin-bottom: 1rem;
        }
        .service-title {
          font-weight: 600;
          font-size: 1.25rem;
          margin-bottom: 0.75rem;
          color: ${brandColors.green};
        }
        .gallery {
          display: grid;
          grid-template-columns: repeat(auto-fit,minmax(280px,1fr));
          gap: 1rem;
        }
        .gallery-item {
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 2px 8px rgba(33,76,40,0.15);
          background: #fff;
        }
        .gallery-img {
          width: 100%;
          display: block;
          height: 180px;
          object-fit: cover;
        }
        .gallery-caption {
          padding: 0.6rem 1rem;
          font-weight: 600;
          font-size: 0.95rem;
          color: ${brandColors.green};
          background: #e6f0e6;
          text-align: center;
        }
        .testimonials {
          max-width: 900px;
          margin: auto;
          display: flex;
          gap: 2rem;
          flex-wrap: wrap;
          justify-content: center;
        }
        .testimonial {
          background: #f5faf5;
          border-radius: 12px;
          box-shadow: 0 2px 10px rgba(33,76,40,0.1);
          padding: 1.5rem;
          flex: 1 1 280px;
          display: flex;
          gap: 1rem;
          align-items: center;
        }
        .testimonial-photo {
          width: 64px;
          height: 64px;
          border-radius: 50%;
          object-fit: cover;
          border: 2px solid ${brandColors.yellow};
          flex-shrink: 0;
        }
        .testimonial-content {
          font-style: italic;
          color: ${brandColors.green};
        }
        .testimonial-name {
          font-weight: 700;
          color: ${brandColors.yellow};
          margin-top: 0.5rem;
          font-size: 0.9rem;
        }
        .contact-section {
          max-width: 600px;
          margin: auto;
          text-align: center;
        }
        form {
          margin-top: 1rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        input, textarea {
          padding: 0.75rem 1rem;
          border-radius: 8px;
          border: 1.5px solid #ccc;
          font-size: 1rem;
          font-family: 'Poppins', sans-serif;
          resize: vertical;
          transition: border-color 0.3s ease;
        }
        input:focus, textarea:focus {
          outline: none;
          border-color: ${brandColors.green};
          box-shadow: 0 0 6px ${brandColors.green}55;
        }
        textarea {
          min-height: 100px;
        }
        .contact-info {
          margin-top: 1.5rem;
          font-size: 1rem;
          color: ${brandColors.green};
        }
        .contact-info a {
          color: ${brandColors.yellow};
          font-weight: 600;
        }
        .btn-submit {
          background-color: ${brandColors.green};
          color: ${brandColors.white};
          border: none;
          padding: 0.9rem 1.5rem;
          border-radius: 40px;
          font-weight: 600;
          cursor: pointer;
          transition: background-color 0.3s ease;
          font-size: 1.1rem;
        }
        .btn-submit:hover {
          background-color: #18381b;
        }
        footer {
          font-size: 0.9rem;
          line-height: 1.3;
        }
        footer .footer-logo {
          max-height: 60px;
          margin-bottom: 0.5rem;
        }
        footer .social-links a {
          margin: 0 0.5rem;
          color: ${brandColors.white};
          font-weight: 600;
        }
        @media (max-width: 600px) {
          .hero h1 {
            font-size: 2rem;
          }
          .hero h2 {
            font-size: 1rem;
          }
          .highlights {
            flex-direction: column;
            align-items: center;
          }
          .testimonials {
            flex-direction: column;
          }
        }
        /* Smooth scroll for anchor links */
        html {
          scroll-behavior: smooth;
        }
        /* Floating WhatsApp button */
        .whatsapp-btn {
          position: fixed;
          bottom: 20px;
          right: 20px;
          background-color: ${brandColors.green};
          border-radius: 50%;
          width: 56px;
          height: 56px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 2px 10px rgba(33,76,40,0.3);
          cursor: pointer;
          z-index: 1000;
          transition: background-color 0.3s ease;
        }
        .whatsapp-btn:hover {
          background-color: #18381b;
        }
        .whatsapp-icon {
          width: 28px;
          height: 28px;
          fill: ${brandColors.yellow};
        }
      `}</style>

      <header>
        <img src={logoUrl} alt="SAMS ENERGY Logo" className="logo" />
        <div className="tagline">Powering a Sustainable Future</div>
      </header>

      <section className="hero" aria-label="Hero section with main headline and call to actions">
        <div className="hero-content">
          <h1>Reliable Solar Solutions for Your Home &amp; Business</h1>
          <h2>Sales • Service • Maintenance • Consulting</h2>
          <div className="btn-group">
            <button className="cta" onClick={() => alert("Get a Free Quote clicked")}>
              Get a Free Quote
            </button>
            <button className="cta" onClick={() => alert("Book a Consultation clicked")}>
              Book a Consultation
            </button>
          </div>
        </div>
      </section>

      <main>
        <section className="about" aria-labelledby="about-title">
          <h2 id="about-title" className="section-title">
            Why Choose SAMS ENERGY
          </h2>
          <p>
            SAMS ENERGY is dedicated to powering East Appalachia and Tennessee with clean, renewable solar energy.
            Our expert team ensures seamless sales, installation, maintenance, and consulting services for your
            home or business.
          </p>
          <div className="highlights" role="list">
            <div className="highlight" role="listitem" aria-label="Certified Installers">
              <div className="highlight-icon" aria-hidden="true">✔️</div>
              Certified Installers
            </div>
            <div className="highlight" role="listitem" aria-label="Local Support">
              <div className="highlight-icon" aria-hidden="true">🏠</div>
              Local Support
            </div>
            <div className="highlight" role="listitem" aria-label="Guaranteed Service">
              <div className="highlight-icon" aria-hidden="true">🛠️</div>
              Guaranteed Service
            </div>
            <div className="highlight" role="listitem" aria-label="Energy Savings">
              <div className="highlight-icon" aria-hidden="true">💡</div>
              Energy Savings
            </div>
          </div>
        </section>

        <section className="services" aria-labelledby="services-title">
          <h2 id="services-title" className="section-title">Our Services</h2>
          <article className="service-card" aria-label="Solar System Sales and Design">
            <div className="service-icon" aria-hidden="true">☀️</div>
            <div className="service-title">Solar System Sales &amp; Design</div>
            <p>Custom solar solutions tailored for your energy needs and budget.</p>
          </article>
          <article className="service-card" aria-label="Installation and Commissioning">
            <div className="service-icon" aria-hidden="true">🔧</div>
            <div className="service-title">Installation &amp; Commissioning</div>
            <p>Professional, safe, and timely installation by certified experts.</p>
          </article>
          <article className="service-card" aria-label="Maintenance and Repairs">
            <div className="service-icon" aria-hidden="true">🛠️</div>
            <div className="service-title">Maintenance &amp; Repairs</div>
            <p>Regular upkeep and quick repairs to maximize system efficiency.</p>
          </article>
          <article className="service-card" aria-label="Consulting and Energy Audits">
            <div className="service-icon" aria-hidden="true">📊</div>
            <div className="service-title">Consulting &amp; Energy Audits</div>
            <p>Expert advice and detailed audits to optimize your energy usage.</p>
          </article>
        </section>

        <section className="gallery" aria-labelledby="gallery-title">
          <h2 id="gallery-title" className="section-title">Completed Projects</h2>
          <figure className="gallery-item">
            <img
              src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=600&q=80"
              alt="Residential Solar Panel Installation in Tennessee"
              className="gallery-img"
              loading="lazy"
            />
            <figcaption className="gallery-caption">Residential Installation - Tennessee</figcaption>
          </figure>
          <figure className="gallery-item">
            <img
              src="https://images.unsplash.com/photo-1549924231-f129b911e442?auto=format&fit=crop&w=600&q=80"
              alt="Commercial Solar Panel Installation in East Appalachia"
              className="gallery-img"
              loading="lazy"
            />
            <figcaption className="gallery-caption">Commercial Installation - East Appalachia</figcaption>
          </figure>
          <figure className="gallery-item">
            <img
              src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=600&q=80"
              alt="Solar Panel Maintenance Project"
              className="gallery-img"
              loading="lazy"
            />
            <figcaption className="gallery-caption">Maintenance Project</figcaption>
          </figure>
        </section>

        <section className="testimonials" aria-labelledby="testimonials-title">
          <h2 id="testimonials-title" className="section-title">Testimonials</h2>
          <blockquote className="testimonial" aria-label="Testimonial from Jane D.">
            <img
              src="https://randomuser.me/api/portraits/women/68.jpg"
              alt="Photo of Jane D."
              className="testimonial-photo"
              loading="lazy"
            />
            <div>
              <p className="testimonial-content">
                “SAMS ENERGY helped us cut our electricity bills by 40%. Reliable and professional service!”
              </p>
              <footer className="testimonial-name">Jane D.</footer>
            </div>
          </blockquote>
          <blockquote className="testimonial" aria-label="Testimonial from Mark T.">
            <img
              src="https://randomuser.me/api/portraits/men/45.jpg"
              alt="Photo of Mark T."
              className="testimonial-photo"
              loading="lazy"
            />
            <div>
              <p className="testimonial-content">
                “Excellent consulting and energy audits that made our commercial building greener and more efficient.”
              </p>
              <footer className="testimonial-name">Mark T.</footer>
            </div>
          </blockquote>
        </section>

        <section className="contact-section" aria-labelledby="contact-title">
          <h2 id="contact-title" className="section-title">Contact &amp; Get a Quote</h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("Thank you for contacting SAMS ENERGY. We will get back to you soon.");
              e.target.reset();
            }}
            aria-label="Contact form to request a quote"
          >
            <input type="text" name="name" placeholder="Name" required aria-required="true" />
            <input type="email" name="email" placeholder="Email" required aria-required="true" />
            <input type="tel" name="phone" placeholder="Phone" required aria-required="true" />
            <textarea name="message" placeholder="Message" required aria-required="true" />
            <button type="submit" className="btn-submit">
              Request a Quote
            </button>
          </form>
          <div className="contact-info" aria-live="polite" aria-atomic="true">
            <p>Phone: <a href="tel:+1234567890">+1 (234) 567-890</a></p>
            <p>Email: <a href="mailto:info@samsenergy.com">info@samsenergy.com</a></p>
          </div>
        </section>
      </main>

      <footer>
        <img src={logoUrl} alt="SAMS ENERGY Logo" className="footer-logo" />
        <div>Powering a Sustainable Future</div>
        <address>
          123 Solar Ave, Knoxville, TN 37901<br />
          Phone: <a href="tel:+1234567890">+1 (234) 567-890</a><br />
          Email: <a href="mailto:info@samsenergy.com">info@samsenergy.com</a><br />
        </address>
        <div className="social-links" aria-label="Social media links">
          <a href="https://facebook.com/samsenergy" target="_blank" rel="noopener noreferrer" aria-label="Facebook">Facebook</a> |{" "}
          <a href="https://twitter.com/samsenergy" target="_blank" rel="noopener noreferrer" aria-label="Twitter">Twitter</a> |{" "}
          <a href="https://linkedin.com/company/samsenergy" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">LinkedIn</a>
        </div>
        <div>© 2025 SAMS ENERGY. All rights reserved.</div>
      </footer>

      <a
        href="https://wa.me/1234567890"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-btn"
        aria-label="Chat with SAMS ENERGY on WhatsApp"
      >
        <svg
          className="whatsapp-icon"
          viewBox="0 0 24 24"
          aria-hidden="true"
          focusable="false"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M20.52 3.48a11.91 11.91 0 10-3.74 16.18l.01.01-1.81 5.85 6.04-1.77-1.77-1.78a11.91 11.91 0 001.27-18.49zm-8.55 15.57a9.01 9.01 0 01-4.72-1.44l-.34-.21-3.07.8.82-2.98-.22-.33a9.01 9.01 0 0115.9-7.9 8.89 8.89 0 01-11.17 10.06zM16.7 14.7c-.23-.11-1.37-.68-1.58-.76-.21-.08-.36-.11-.51.11-.15.23-.58.76-.71.92-.13.15-.26.17-.49.06-.23-.11-1- .37-1.9-1.17-.7-.62-1.17-1.39-1.3-1.61-.13-.22-.01-.34.1-.45.1-.1.23-.26.34-.39.11-.13.15-.22.23-.37.08-.15.04-.28-.02-.39-.06-.11-.5-1.2-.68-1.63-.18-.43-.36-.37-.51-.38-.13 0-.28-.01-.43-.01-.15 0-.39.06-.59.28-.2.22-.78.76-.78 1.85 0 1.09.8 2.15.91 2.3.11.15 1.57 2.4 3.8 3.36.53.23.94.37 1.26.47.53.17 1.01.15 1.39.09.42-.07 1.37-.56 1.56-1.11.19-.55.19-1.02.13-1.11-.06-.08-.22-.13-.45-.24z" />
        </svg>
      </a>
    </>
  );
}