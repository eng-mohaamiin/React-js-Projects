import React from 'react'

const Footer = () => {
  return (
    <footer class="footer bg-black">
    <div class="container">
      <div class="footer-grid">
        <div>
          <a href="index.html">
            <img src="./white-logo.png" alt="logo" />
          </a>
          <div>
            <i class="fab fa-linkedin"></i>
            <i class="fab fa-twitter"></i>
          </div>
        </div>
        <div>
          <h4>Company</h4>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Our Course</a></li>
            <li><a href="#">Join Our Mentorship</a></li>
          </ul>
        </div>
        <div>
          <h4>Resources</h4>
          <ul>
            <li><a href="#">Downloadable PDF</a></li>
            <li><a href="#">Courses</a></li>
            <li><a href="#">Recent Courses</a></li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            <li>
              <a href="#">madaale@gmail.com</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </footer>
  )
}

export default Footer
