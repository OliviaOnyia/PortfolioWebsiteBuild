import React from 'react'
import { NavLink } from 'react-router'

function Navbar() {
  return (

     <>
      {/* <header>
        <h1>Project Tracker</h1>
        <p>Plan work, update tasks and track progress across your project board.</p>
      </header> */}
      <nav aria-label="Primary">
        <ul>
          <li><NavLink to="/">Home</NavLink></li>
          {/* <li><NavLink to="/summary">Summary</NavLink></li>
          <li><NavLink to="/about">About</NavLink></li> */}
        </ul>
      </nav>
    </>


    // <nav className="navbar">
    //   <ul>
    //     <li><a href="/" className="nav-home">Home</a></li>
    //     <li><a href="/about" className="nav-about">About</a></li>
    //     <li><a href="/technical" className="nav-technical">Technical Art</a></li>
    //     <li><a href="/3d" className="nav-artist">3D Art</a></li>
    //     <li><a href="/composer" className="nav-composer">Composer</a></li>
    //     <li><a href="/contact" className="nav-contact">Contact</a></li>
    //   </ul>
    // </nav>
  );
}

export default Navbar;