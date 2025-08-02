import "./Hero.css";
import handIcon from "../Assets/hand_icon.png";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import  heroImage  from '../Assets/hero_image.png';

const Hero = () => {
    return(
        <div className = "hero-section">
            <div className="hero-left">
                <h4>NEW ARRIVALS ONLY</h4>
                <div className="hand-icon">
                    <p>new</p><img src = {handIcon}/>
                </div>
                <p>collections</p>
                <p>for everyone</p>
                <button>Latest Collection <FontAwesomeIcon icon = {faArrowRight}/></button> 
            </div>
            <div className="hero-right">
                <img src = {heroImage} alt = "hero-image" />
            </div>
        </div>
    )
}

export default Hero;