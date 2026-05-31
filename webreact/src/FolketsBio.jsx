import React, { Component } from "react";
import LikeButton from "./components/LikeButton";

class FolketsBio extends Component {
  render() {
    return (
      <main>
        <section className="hero">
          <div className="hero-video">
            <video controls poster="images/hamnetbild.jpg">
              <source src="media/hamnet-trailer.mp4" type="video/mp4" />
              <track
                src="media/hamnet-text-sv.vtt"
                kind="subtitles"
                srcLang="sv"
                label="Svenska"
              />
              <track
                src="media/hamnet-text-en.vtt"
                kind="subtitles"
                srcLang="en"
                label="English"
              />
              Din webbläsare stödjer inte video.
            </video>
          </div>

          <div className="hero-text">
            <div className="top-row">
              <div className="newmoviebox">
                <p>NU PÅ BIO</p>
              </div>
              <div className="rating">
                <img
                  src="images/imdb-logo-cinema.svg"
                  alt="imdb"
                  className="rating-icon"
                />
                <div className="rating-text">
                  <p>7.9</p>
                </div>
              </div>
            </div>
            <br />
            <h1>HAMNET</h1>
            <h5>PREMIÄR 27 FEB</h5>
            <div className="movie-description">
              <p>
                HAMNET, från den Oscar®belönade författaren/regissören Chloé
                Zhao, berättar den starka historien om kärleken och sorgen som
                inspirerade skapandet av Shakespeares tidlösa mästerverk,
                Hamlet.
              </p>
            </div>
            <div className="divider-herotext"></div>
            <div className="hero-info">
              <span className="left">Regissör:</span>
              <span className="right">Chloé Zhao</span>
            </div>
            <div className="hero-info">
              <span className="left">Genre:</span>
              <span className="right">Drama</span>
            </div>
            <div className="hero-info">
              <span className="left">Speltid:</span>
              <span className="right">2 tim 6 min</span>
            </div>
            <div className="hero-info">
              <span className="left">Språk:</span>
              <span className="right">Engelska</span>
            </div>
            <br />
            <div className="button-row">
              <button className="buy-button">KÖP BILJETTER</button>
              <button className="info-button">
                <img
                  src="images/icons/info-circle-svgrepo-com.svg"
                  alt="info"
                  className="infoicon"
                />
              </button>
            </div>
          </div>
        </section>
        <br />
        <br />
        <br />
        <h1>JUST NU</h1>
        <div className="row-over-movies">
          <h6>Välj en film för att boka biljetter</h6>
          <div className="scroll-movies">
            <button type="button" className="arrow-box">
              <img
                src="images/icons/arrow-left4-svgrepo-com.svg"
                alt="arrow"
                className="arrowicon"
              />
            </button>
            <button className="date-box">IDAG</button>
            <button className="date-box">IMORGON</button>
            <button className="date-box">10 MARS</button>
            <button type="button" className="arrow-box">
              <img
                src="images/icons/arrow-right4-svgrepo-com.svg"
                alt="arrow"
                className="arrowicon"
              />
            </button>
          </div>
        </div>
        <br />
        <div className="movie-container-onerow">
          <div className="divider"></div>

          <div className="movie-scroll" id="movieRow">
            <div className="movie-card">
              <img
                src="images/isthisthingon.jpeg"
                alt="Is This Thing On?"
                className="movie-poster"
              />
              <LikeButton />
              <div className="rating-small">
                <img
                  src="images/imdb-logo-cinema.svg"
                  alt="imdb"
                  className="rating-icon-small"
                />
                <div className="rating-text-small">
                  <p>7.9</p>
                </div>
              </div>
              <br />
              <div className="movie-info">
                <h3>Is This Thing On?</h3>
                <div className="time-genre-row">
                  <p>Komedi/Drama</p>
                  <img
                    src="images/icons/dot-small-svgrepo-com.svg"
                    className="doticon"
                  />
                  <img
                    src="images/icons/clock-0700-svgrepo-com.svg"
                    className="clockicon"
                  />
                  <p>2 tim 1 min</p>
                </div>
                <br />
                <p>Premiär: 27 Feb 2026</p>
                <p>Land: USA</p>
                <p>Språk: Engelska</p>
              </div>
              <br />
              <div className="showtimes">
                <button className="showtime">
                  <p>14:00</p>
                </button>
                <button className="showtime">
                  <p>17:30</p>
                </button>
                <button className="showtime">
                  <p>20:00</p>
                </button>
              </div>
            </div>

            <div className="movie-card">
              <img
                src="images/sirat.jpg"
                alt="Sîrat"
                className="movie-poster"
              />
              <LikeButton />
              <div className="rating-small">
                <img
                  src="images/imdb-logo-cinema.svg"
                  alt="imdb"
                  className="rating-icon-small"
                />
                <div className="rating-text-small">
                  <p>7.9</p>
                </div>
              </div>
              <br />
              <div className="movie-info">
                <h3>Sîrat</h3>
                <div className="time-genre-row">
                  <p>Drama</p>
                  <img
                    src="images/icons/dot-small-svgrepo-com.svg"
                    className="doticon"
                  />
                  <img
                    src="images/icons/clock-0700-svgrepo-com.svg"
                    className="clockicon"
                  />
                  <p>1 tim 55 min</p>
                </div>
                <br />
                <p>Premiär: 6 Mars 2026</p>
                <p>Land: Frankrike/Spanien</p>
                <p>Språk: Spanska</p>
              </div>
              <br />
              <div className="showtimes">
                <button className="showtime">
                  <p>14:00</p>
                </button>
                <button className="showtime">
                  <p>17:30</p>
                </button>
                <button className="showtime">
                  <p>20:00</p>
                </button>
              </div>
            </div>

            <div className="movie-card">
              <img
                src="images/ungamodrar.jpg"
                alt="Unga Mödrar"
                className="movie-poster"
              />
              <LikeButton />
              <div className="rating-small">
                <img
                  src="images/imdb-logo-cinema.svg"
                  alt="imdb"
                  className="rating-icon-small"
                />
                <div className="rating-text-small">
                  <p>7.9</p>
                </div>
              </div>
              <br />
              <div className="movie-info">
                <h3>Unga Mödrar</h3>
                <div className="time-genre-row">
                  <p>Drama</p>
                  <img
                    src="images/icons/dot-small-svgrepo-com.svg"
                    className="doticon"
                  />
                  <img
                    src="images/icons/clock-0700-svgrepo-com.svg"
                    className="clockicon"
                  />
                  <p>1 tim 45 min</p>
                </div>
                <br />
                <p>Premiär: 6 Mars 2026</p>
                <p>Land: Belgien/Frankrike</p>
                <p>Språk: Franska</p>
              </div>
              <br />
              <div className="showtimes">
                <button className="showtime">
                  <p>14:00</p>
                </button>
                <button className="showtime">
                  <p>17:30</p>
                </button>
                <button className="showtime">
                  <p>20:00</p>
                </button>
              </div>
            </div>

            <div className="movie-card">
              <img src="images/varn.jpeg" alt="Värn" className="movie-poster" />
              <LikeButton />
              <div className="rating-small">
                <img
                  src="images/imdb-logo-cinema.svg"
                  alt="imdb"
                  className="rating-icon-small"
                />
                <div className="rating-text-small">
                  <p>7.9</p>
                </div>
              </div>
              <br />
              <div className="movie-info">
                <h3>Värn</h3>
                <div className="time-genre-row">
                  <p>Drama</p>
                  <img
                    src="images/icons/dot-small-svgrepo-com.svg"
                    className="doticon"
                  />
                  <img
                    src="images/icons/clock-0700-svgrepo-com.svg"
                    className="clockicon"
                  />
                  <p>1 tim 21 min</p>
                </div>
                <br />
                <p>Premiär: 27 Feb 2026</p>
                <p>Land: Sverige</p>
                <p>Språk: Svenska</p>
              </div>
              <br />
              <div className="showtimes">
                <button className="showtime">
                  <p>14:00</p>
                </button>
                <button className="showtime">
                  <p>17:30</p>
                </button>
                <button className="showtime">
                  <p>20:00</p>
                </button>
              </div>
            </div>

            <div className="movie-card">
              <img
                src="images/begyndelser.jpg"
                alt="Begynnelser"
                className="movie-poster"
              />
              <LikeButton />
              <div className="rating-small">
                <img
                  src="images/imdb-logo-cinema.svg"
                  alt="imdb"
                  className="rating-icon-small"
                />
                <div className="rating-text-small">
                  <p>7.9</p>
                </div>
              </div>
              <br />
              <div className="movie-info">
                <h3>Begynnelser</h3>
                <div className="time-genre-row">
                  <p>Drama</p>
                  <img
                    src="images/icons/dot-small-svgrepo-com.svg"
                    className="doticon"
                  />
                  <img
                    src="images/icons/clock-0700-svgrepo-com.svg"
                    className="clockicon"
                  />
                  <p>1 tim 36 min</p>
                </div>
                <br />
                <p>Premiär: 13 Mars 2026</p>
                <p>Land: Danmark</p>
                <p>Språk: Danska</p>
              </div>
              <br />
              <div className="showtimes">
                <button className="showtime">
                  <p>14:00</p>
                </button>
                <button className="showtime">
                  <p>17:30</p>
                </button>
                <button className="showtime">
                  <p>20:00</p>
                </button>
              </div>
            </div>

            <div className="movie-card">
              <img
                src="images/killbill.jpeg"
                alt="Kill Bill"
                className="movie-poster"
              />
              <LikeButton />
              <div className="rating-small">
                <img
                  src="images/imdb-logo-cinema.svg"
                  alt="imdb"
                  className="rating-icon-small"
                />
                <div className="rating-text-small">
                  <p>7.9</p>
                </div>
              </div>
              <br />
              <div className="movie-info">
                <h3>Kill Bill: The Whole Bloody Affair</h3>
                <div className="time-genre-row">
                  <p>Action/Thriller</p>
                  <img
                    src="images/icons/dot-small-svgrepo-com.svg"
                    className="doticon"
                  />
                  <img
                    src="images/icons/clock-0700-svgrepo-com.svg"
                    className="clockicon"
                  />
                  <p>4 tim 35 min</p>
                </div>
                <br />
                <p>Premiär: 13 Mars 2026</p>
                <p>Land: USA</p>
                <p>Språk: Engelska</p>
              </div>
              <br />
              <div className="showtimes">
                <button className="showtime">
                  <p>14:00</p>
                </button>
                <button className="showtime">
                  <p>17:30</p>
                </button>
                <button className="showtime">
                  <p>20:00</p>
                </button>
              </div>
            </div>

            <div className="movie-card">
              <img
                src="images/mecenaten.jpg"
                alt="Mecenaten"
                className="movie-poster"
              />
              <LikeButton />
              <div className="rating-small">
                <img
                  src="images/imdb-logo-cinema.svg"
                  alt="imdb"
                  className="rating-icon-small"
                />
                <div className="rating-text-small">
                  <p>7.9</p>
                </div>
              </div>
              <br />
              <div className="movie-info">
                <h3>Mecenaten</h3>
                <div className="time-genre-row">
                  <p>Drama</p>
                  <img
                    src="images/icons/dot-small-svgrepo-com.svg"
                    className="doticon"
                  />
                  <img
                    src="images/icons/clock-0700-svgrepo-com.svg"
                    className="clockicon"
                  />
                  <p>1 tim 40 min</p>
                </div>
                <br />
                <p>Premiär: 20 Mars 2026</p>
                <p>Land: Sverige</p>
                <p>Språk: Svenska</p>
              </div>
              <br />
              <div className="showtimes">
                <button className="showtime">
                  <p>14:00</p>
                </button>
                <button className="showtime">
                  <p>17:30</p>
                </button>
                <button className="showtime">
                  <p>20:00</p>
                </button>
              </div>
            </div>

            <div className="movie-card">
              <img
                src="images/romeria.jpg"
                alt="Romería"
                className="movie-poster"
              />
              <LikeButton />
              <div className="rating-small">
                <img
                  src="images/imdb-logo-cinema.svg"
                  alt="imdb"
                  className="rating-icon-small"
                />
                <div className="rating-text-small">
                  <p>7.9</p>
                </div>
              </div>
              <br />
              <div className="movie-info">
                <h3>Romería</h3>
                <div className="time-genre-row">
                  <p>Drama</p>
                  <img
                    src="images/icons/dot-small-svgrepo-com.svg"
                    className="doticon"
                  />
                  <img
                    src="images/icons/clock-0700-svgrepo-com.svg"
                    className="clockicon"
                  />
                  <p>1 tim 55 min</p>
                </div>
                <br />
                <p>Premiär: 13 Mars 2026</p>
                <p>Land: Spanien</p>
                <p>Språk: Spanska</p>
              </div>
              <br />
              <div className="showtimes">
                <button className="showtime">
                  <p>14:00</p>
                </button>
                <button className="showtime">
                  <p>17:30</p>
                </button>
                <button className="showtime">
                  <p>20:00</p>
                </button>
              </div>
            </div>

            <div className="movie-card">
              <img
                src="images/sentimental_value.jpg"
                alt="Sentimental Value"
                className="movie-poster"
              />
              <LikeButton />
              <div className="rating-small">
                <img
                  src="images/imdb-logo-cinema.svg"
                  alt="imdb"
                  className="rating-icon-small"
                />
                <div className="rating-text-small">
                  <p>7.9</p>
                </div>
              </div>
              <br />
              <div className="movie-info">
                <h3>Sentimental Value</h3>
                <div className="time-genre-row">
                  <p>Drama</p>
                  <img
                    src="images/icons/dot-small-svgrepo-com.svg"
                    className="doticon"
                  />
                  <img
                    src="images/icons/clock-0700-svgrepo-com.svg"
                    className="clockicon"
                  />
                  <p>2 tim 13 min</p>
                </div>
                <br />
                <p>Premiär: 26 Sept 2025</p>
                <p>Land: Norge</p>
                <p>Språk: Norska</p>
              </div>
              <br />
              <div className="showtimes">
                <button className="showtime">
                  <p>14:00</p>
                </button>
                <button className="showtime">
                  <p>17:30</p>
                </button>
                <button className="showtime">
                  <p>20:00</p>
                </button>
              </div>
            </div>

            <div className="movie-card">
              <img
                src="images/stalsystrar.jpeg"
                alt="Stålsystrar"
                className="movie-poster"
              />
              <LikeButton />
              <div className="rating-small">
                <img
                  src="images/imdb-logo-cinema.svg"
                  alt="imdb"
                  className="rating-icon-small"
                />
                <div className="rating-text-small">
                  <p>7.9</p>
                </div>
              </div>
              <br />
              <div className="movie-info">
                <h3>Stålsystrar - Som Sista Dagen</h3>
                <div className="time-genre-row">
                  <p>Komedi/Drama</p>
                  <img
                    src="images/icons/dot-small-svgrepo-com.svg"
                    className="doticon"
                  />
                  <img
                    src="images/icons/clock-0700-svgrepo-com.svg"
                    className="clockicon"
                  />
                  <p>1 tim 48 min</p>
                </div>
                <br />
                <p>Premiär: 27 Feb 2026</p>
                <p>Land: Finland</p>
                <p>Språk: Finska</p>
              </div>
              <br />
              <div className="showtimes">
                <button className="showtime">
                  <p>14:00</p>
                </button>
                <button className="showtime">
                  <p>17:30</p>
                </button>
                <button className="showtime">
                  <p>20:00</p>
                </button>
              </div>
            </div>

            <div className="movie-card">
              <img
                src="images/testament.jpg"
                alt="The Testament Of Ann Lee"
                className="movie-poster"
              />
              <LikeButton />
              <div className="rating-small">
                <img
                  src="images/imdb-logo-cinema.svg"
                  alt="imdb"
                  className="rating-icon-small"
                />
                <div className="rating-text-small">
                  <p>7.9</p>
                </div>
              </div>
              <br />
              <div className="movie-info">
                <h3>The Testament Of Ann Lee</h3>
                <div className="time-genre-row">
                  <p>Musikal/Drama</p>
                  <img
                    src="images/icons/dot-small-svgrepo-com.svg"
                    className="doticon"
                  />
                  <img
                    src="images/icons/clock-0700-svgrepo-com.svg"
                    className="clockicon"
                  />
                  <p>2 tim 17 min</p>
                </div>
                <br />
                <p>Premiär: 20 Mars 2026</p>
                <p>Land: USA</p>
                <p>Språk Engelska</p>
              </div>
              <br />
              <div className="showtimes">
                <button className="showtime">
                  <p>14:00</p>
                </button>
                <button className="showtime">
                  <p>17:30</p>
                </button>
                <button className="showtime">
                  <p>20:00</p>
                </button>
              </div>
            </div>

            <div className="movie-card">
              <img
                src="images/tvaaglagare.jpg"
                alt="Två Åklagare"
                className="movie-poster"
              />
              <LikeButton />
              <div className="rating-small">
                <img
                  src="images/imdb-logo-cinema.svg"
                  alt="imdb"
                  className="rating-icon-small"
                />
                <div className="rating-text-small">
                  <p>7.9</p>
                </div>
              </div>
              <br />
              <div className="movie-info">
                <h3>Två Åklagare</h3>
                <div className="time-genre-row">
                  <p>Drama</p>
                  <img
                    src="images/icons/dot-small-svgrepo-com.svg"
                    className="doticon"
                  />
                  <img
                    src="images/icons/clock-0700-svgrepo-com.svg"
                    className="clockicon"
                  />
                  <p>1 tim 57 min</p>
                </div>
                <br />
                <p>Premiär: 20 Mars 2026</p>
                <p>Land: Frankrike/Tyskland</p>
                <p>Språk: Ryska</p>
              </div>
              <br />
              <div className="showtimes">
                <button className="showtime">
                  <p>14:00</p>
                </button>
                <button className="showtime">
                  <p>17:30</p>
                </button>
                <button className="showtime">
                  <p>20:00</p>
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    );
  }
}

export default FolketsBio;
