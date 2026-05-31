import React from "react";

class Footer extends React.Component {
  render() {
    return (
      <footer class="site-footer">
        <div class="footer-content">
          <div class="footer-logo">
            <img
              src="images/folketsbio-logga.png"
              alt="Folkets Bio"
              class="footer-logo"
            />
            <p>Kvalitativa filmer för barn och vuxna sedan 1973</p>
          </div>
          <div class="utforska">
            <ul class="footer-links">
              <li class="list-header">UTFORSKA</li>
              <li>
                <a href="filmer.html">Filmer</a>
              </li>
              <li>
                <a href="event.html">Event</a>
              </li>
              <li>
                <a href="kalender.html">Kalender</a>
              </li>
              <li>
                <a href="tillgänglighet.html">Tillgänglighet</a>
              </li>
              <li>
                <a href="hitta-oss.html">Hitta oss</a>
              </li>
              <li>
                <a href="om-oss.html">Om oss</a>
              </li>
            </ul>
          </div>
          <div class="gemenskap">
            <ul class="footer-links">
              <li class="list-header">GEMENSKAP</li>
              <li>
                <a href="">Medlemsklubb</a>
              </li>
              <li>
                <a href="smafolketsbio.html">Knattebio</a>
              </li>
              <li>
                <a href="">Skolbio</a>
              </li>
              <li>
                <a href="">Presentkort</a>
              </li>
            </ul>
          </div>
          <div class="kontakt">
            <ul class="footer-links">
              <li class="list-header">KONTAKT</li>
              <li>
                <img
                  src="images/icons/location-pin-alt-1-svgrepo-com.svg"
                  class="list-icon"
                />
                <span>Västra Strandgatan 8A, Umeå</span>
              </li>
              <li>
                <img
                  src="images/icons/telephone-call-telephone-svgrepo-com.svg"
                  class="list-icon"
                />
                <span>0727-13 43 40</span>
              </li>
              <li>
                <img
                  src="images/icons/mail-svgrepo-com.svg"
                  class="list-icon"
                />
                <span>info@folketsbioumea.se</span>
              </li>
            </ul>
          </div>
          <li class="newsletter">
            <span class="newsletter-title">NYHETSBREV</span>
            <br />
            <form
              class="newsletter-form"
              action="mailto:exempel@domän.se"
              method="post"
              enctype="text/plain"
            >
              <label for="newsletter-email" class="visually-hidden">
                E-postadress
              </label>

              <input
                type="email"
                id="newsletter-email"
                name="email"
                placeholder="Din e-postadress"
                class="newsletter-input"
                required
              />

              <button type="submit" class="newsletter-button">
                ANMÄL
              </button>
            </form>

            <div class="newsletter-icons">
              <div class="newsletter-icons">
                <a
                  href="https://www.facebook.com/folketsbioumea"
                  class="icon-box"
                >
                  <img
                    src="images/icons/facebook-svgrepo-com.svg"
                    alt="Facebook"
                  />
                </a>
                <a
                  href="https://www.instagram.com/folketsbioumea"
                  class="icon-box"
                >
                  <img
                    src="images/icons/instagram-167-svgrepo-com.svg"
                    alt="Instagram"
                  />
                </a>
              </div>
            </div>
          </li>
        </div>
        <div class="footer-divider"></div>
        <p>© 2026 Folkets Bio Umeå Drivs med Kinoplex</p>
      </footer>
    );
  }
}

export default Footer;
