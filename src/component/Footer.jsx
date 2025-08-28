import React from 'react'
import './Footer.css'

function Footer() {
  return (
   <>
   <div className="footer-main">

    <div className="footer-content">

    <div className="contact">
        <h3>contact us </h3>
        <p>10269 Alexandria Pikebr <br />
Alexandria, KY 41001</p>
<a href=""> Map & Hours</a>
<a href=""> 859-647-2628</a>

<div className="social-icon">

</div>
    </div>

    <div className="links">
        <h3>links</h3>
        <a href="">New Inventory</a>
        <a href="">Used INventory</a>
        <a href="">Service</a>
        <a href="">Delaer info</a>
        <a href="">Contact</a>
    </div>

    <div className="weads-marine">
        <h3>Wedas marine</h3>
        <a href="">policy</a>
        <a href="">privacy</a>
        <a href="">Accessibility</a>
        <a href="">terms</a>
        <a href="">Site map</a>
    </div>

    <div className="copy-right">
        <p>Copyright© 2025 Dealer Spike <br />
All Rights Reserved</p>
<img src="footer-logo.png" alt="footerlogo" />
    </div>

    </div>
   </div>
   </>
  )
}

export default Footer