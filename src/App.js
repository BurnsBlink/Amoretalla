import React, { useState } from 'react';
import { NavLink, Route, Routes, Navigate } from 'react-router-dom';
import Hamburger from 'hamburger-react';
import About from './about/About';
import ContactForm from './contact/ContactForm';
import Events from './events/Events';
import Collection from './collection/Collection';
import Main from './main/Main';
import Product from './product/Product';
import Footer from './footer/Footer';
import './styles/main.scss';

function App() {
  const [navbarOpen, setNavbarOpen] = useState(false);

  const handleToggle = () => setNavbarOpen(!navbarOpen);
  const closeMenu = () => setNavbarOpen(false);

  return (
    <div className="App">
      <nav className="navBar">
        <ul className={`menuNav ${navbarOpen ? 'showMenu' : ''}`}>
          <div className="mobileSubLinks">
            <NavLink
              className="mobileSubLink"
              onClick={closeMenu}
              to="/"
              aria-label="Home"
            >
              Home
            </NavLink>
            <NavLink
              className="mobileSubLink"
              onClick={closeMenu}
              to="/collections"
              aria-label="Collections"
            >
              Collections
            </NavLink>
            <NavLink
              className="mobileSubLink"
              onClick={closeMenu}
              to="/events"
              aria-label="Events"
            >
              Events
            </NavLink>
            <NavLink
              className="mobileSubLink"
              onClick={closeMenu}
              to="/about"
              aria-label="About Us"
            >
              About Us
            </NavLink>
            <NavLink
              className="mobileSubLink"
              onClick={closeMenu}
              to="/contact"
              aria-label="Contact Us"
            >
              Contact Us
            </NavLink>
            {/* Future brand switcher can live here later */}
          </div>
        </ul>
      </nav>

      <div className="globalHeader">
        <button
          className={`hamburgerMenu ${navbarOpen ? 'hamburgerMenuOpen' : ''}`}
          onClick={handleToggle}
          aria-expanded={navbarOpen}
          aria-label="Toggle navigation"
        >
          <Hamburger
            toggled={navbarOpen}
            toggle={setNavbarOpen}
            size={28}
            distance="lg"
            color={navbarOpen ? '#ffffff' : '#333'}
          />
        </button>

        <NavLink to="/" className="logoLink" onClick={closeMenu}>
          <div className="logoStack">
            <img
              className="blackLogo"
              src="/images/blacklogo.png"
              alt="Amorétalla logo"
            />
            <img
              className="longNameLogo"
              src="https://ik.imagekit.io/r596hampx/amoreLongNameBlack_QsCaHQlI4.png"
              alt="Amorétalla"
            />
          </div>
        </NavLink>

        <div className="headerSpacer"></div>
      </div>

      <Routes>
        {/* Current Bridal experience */}
        <Route path="/" element={<Main />} />
        <Route path="/collections" element={<Navigate to="/collections/romance" replace />} />
        <Route path="/collections/:collection" element={<Collection />} />
        <Route path="/product/:name" element={<Product />} />
        <Route path="/events" element={<Events />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<ContactForm />} />

        {/* Future brand entry points – placeholders for now */}
        {/* <Route path="/couture/*" element={<CoutureApp />} /> */}
        {/* <Route path="/soiree/*" element={<SoireeApp />} /> */}
      </Routes>

      <Footer />
    </div>
  );
}

export default App;