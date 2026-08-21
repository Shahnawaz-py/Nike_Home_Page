import React from 'react'

function Navbar() {
  return (
    <div>
    <nav className='container'>
        <div className="logo">
          <img src="/images/brand_logo.png" alt="logo" />
        </div>
        <ul>
          <a href="#menu"><li>Menu</li></a>
          <a href="#"><li>Location</li></a>
          <a href="#"><li>About</li></a>
          <a href="#"><li>Contact</li></a>
        </ul>
        <button className='login-btn'>Login</button>
      </nav>
    </div>
  )
}

export default Navbar