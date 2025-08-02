import { useShopContext } from "../Context/ShopContext";
import { useParams } from "react-router-dom";
import "./CSS/ProductDetail.css";
import Breadcrumb from "../Components/Breadcrumbs/Breadcrumb";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";

const ProductDetails = () => {
  const params = useParams();

  const { all_products } = useShopContext();

  const selectedProduct = all_products.find(
    (product) => product.id === Number(params.prodId)
  );
  console.log(selectedProduct);

  return (
    <>
    <Breadcrumb product = {selectedProduct}/>
      <div className="productDetail-container">
        <div className="productDetail-left">
          <div className="productDetail-img-list">
            <img src={selectedProduct.image} width = {"100%"} />
            <img src={selectedProduct.image} width = {"100%"}/>
            <img src={selectedProduct.image} width = {"100%"}/>
            <img src={selectedProduct.image} width = {"100%"}/>
          </div>
          <div className="productDetail-main-img">
            <img
              src={selectedProduct.image}
              className="productDetail-main-img" width = {"100%"} />
          </div>
        </div>
        <div className="productDetail-right">
          <h1>{selectedProduct.name}</h1>
          <div className="productDetail-ratings">
            <FontAwesomeIcon icon={faStar} className="full-star" />
            <FontAwesomeIcon icon={faStar} className="full-star" />
            <FontAwesomeIcon icon={faStar} className="full-star" />
            <FontAwesomeIcon icon={faStar} className="full-star" />
            <FontAwesomeIcon icon={faStar} className="dull-star" />
          </div>
          <p>(122)</p>
          <div className="product-prices">
            <span className="product-new-price">
              ${selectedProduct.new_price}
            </span>
            <span className="product-old-price">
              ${selectedProduct.old_price}
            </span>
          </div>
          <div className="productDetail-description">
            A lightweight, usually knitted, pullover shirt, close-fitting and
            with a round neckline and short sleeves, worn as an undershirt or
            outer garment.
          </div>
          <div className="productDetail-sizes">
            <h1>Select Size</h1>
            <div className="productDetail-size">
              <div>S</div>
              <div>M</div>
              <div>L</div>
              <div>XL</div>
              <div>XXL</div>
            </div>
          </div>
          <button>ADD TO CART</button>
          <p className="productDetail-category">
            <span>Category: </span>
            {selectedProduct.category}
          </p>
          <p className="tags">
            <span>Tags: </span>Women, T-Shirt, Crop Top
          </p>
        </div>
      </div>
    </>
  );
};

export default ProductDetails;
