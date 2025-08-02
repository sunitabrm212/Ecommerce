import "./NewsLetter.css";

const NewsLetter = () => {
    return(
        <div className="news-letter">
            <h1>Get Exclusive Offer On Your Email</h1>
            <p>Subscribe to our newsletter and stay updated.</p>
            <div className="email">
                <input type="email" placeholder = "Your email id" />
                <button>Subscribe</button>
            </div>
        </div>
    )
}

export default NewsLetter;