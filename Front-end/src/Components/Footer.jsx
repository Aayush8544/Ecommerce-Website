import React from 'react'
import instagram_icon from "../Assets/Frontend_Assets/instagram_icon.png"
import pinterest_icon from "../Assets/Frontend_Assets/pinterest_icon.png"
import whatsapp_icon from "../Assets/Frontend_Assets/whatsapp_icon.png"
import "./Footer.css"
const Footer = () => {
  return (
    <div className='footer'>
        
        <div className="footer-links">
            <ul>
                <li>Company</li>
                <li>Products</li>
                <li>Offices</li>
                <li>About</li>
                <li>Contact</li>
            </ul>
        </div>
        <div className="footerIcons">
            <img src={instagram_icon} alt="" />
            <img src={pinterest_icon} alt="" />
            <img src={whatsapp_icon} alt="" />
        </div>
        <hr />
        <div className="copyrights">
            <p>Copyright@2026- All Right Reserved</p>
        </div>
    </div>
  )
}

export default Footer