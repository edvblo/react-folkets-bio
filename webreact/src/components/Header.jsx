import React from "react";

class Header extends React.Component {
  render() {
    return (
      <header>
        <nav class="navbar">
          <div class="nav-left">
            <a href="index.html">
              <img
                src="images/folketsbio-logga.png"
                alt="Folkets Bio logga"
                class="logga-hemsida"
              />
            </a>
          </div>

          <ul class="menu">
            <li>
              <a href="filmer.html" class="menu-link">
                Filmer
              </a>
            </li>
            <li>
              <a href="event.html" class="menu-link">
                Evenemang
              </a>
            </li>
            <li class="dropdown">
              <a href="smafolketsbio.html" class="menu-link dropdown-toggle">
                Barn & Ungdom
              </a>

              <ul class="submenu">
                <li>
                  <a href="smafolketsbio.html">Knattebio</a>
                </li>
                <li>
                  <a href="#">Skolbio</a>
                </li>
              </ul>
            </li>
            <li>
              <a href="om-oss.html" class="menu-link">
                Om oss
              </a>
            </li>
            <li>
              <a href="hitta-oss.html" class="menu-link">
                Hitta oss
              </a>
            </li>
          </ul>

          <div class="nav-right">
            <form role="search" class="search-form">
              <label for="site-search" class="visually-hidden">
                Sök allt på sidan
              </label>
              <input
                type="search"
                id="site-search"
                class="searchbar"
                placeholder="Sök"
              />
            </form>

            <a href="profil.html" aria-label="Profil">
              <img
                src="images/icons/user-regular-full.svg"
                class="profilikon"
                alt="profil"
              />
            </a>

            <button onclick="toggleCinemaMode()" class="cinema-btn">
              <img
                src="images/icons/cinema-play-screen-movie-svgrepo-com.svg"
                alt="Cinema mode"
              />
            </button>

            <div class="hamburger">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </nav>
      </header>
    );
  }
}

export default Header;
