import "./Footer.css"
import logo from "../Assets/logo_big.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInstagram, faPinterest, faWhatsapp } from "@fortawesome/free-brands-svg-icons";

const Footer = () => {
    return(
        <div className="footer">
            <div className="footer-logo">
                <img  src = {logo} />
                <span>SHOPPER</span>
            </div>
            <div className="footer-links">
                <li>Company</li>
                <li>Products</li>
                <li>Offices</li>
                <li>About</li>
                <li>Contact</li>
            </div>
            <div className="footer-social-media">
                <FontAwesomeIcon icon = {faInstagram} />
                <FontAwesomeIcon icon = {faPinterest} />
                <FontAwesomeIcon icon = {faWhatsapp} />
            </div>
            <div className="footer-copyright">
                <hr />
                <p>Copyright © 2025 - All Right Reserved</p>
            </div>
        </div>
    )
}

export default Footer;