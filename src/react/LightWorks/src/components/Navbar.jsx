import React from 'react';

function Navbar() {
  return (
    <nav className="navbar">
      <ul>
        <li><a href="/" className="nav-home">Home</a></li>
        <li><a href="/about" className="nav-about">About</a></li>
        <li><a href="/technical" className="nav-technical">Technical Art</a></li>
        <li><a href="/3d" className="nav-artist">3D Art</a></li>
        <li><a href="/composer" className="nav-composer">Composer</a></li>
        <li><a href="/contact" className="nav-contact">Contact</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;