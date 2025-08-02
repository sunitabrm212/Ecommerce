import "./Offer.css";
import offerImage from "../Assets/exclusive_image.png"

const Offer = () => {
    return(
        <div className = "offer">
            <div className="offer-left">
                <h1>Exclusive <br /> Offers For You</h1>
                <p>ONLY ON BEST SELLER PRODUCTS</p>
                <button>Check now</button>
            </div>
            <div className="offer-right">
                <img src={offerImage} alt="offer image" />
            </div>
        </div>
    )
}

export default Offer;