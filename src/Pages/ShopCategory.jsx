import { useShopContext } from "../Context/ShopContext";
import "./CSS/ShopCategory.css"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCaretDown } from "@fortawesome/free-solid-svg-icons/faCaretDown";
import Item from "../Components/Item/Item";

function ShopCategory(props){
    const {all_products} = useShopContext();
    return(
        <div className="shop-category">
            <img src = {props.banner} className = "shopCategory-banner" />
            <div className="shopCategory-indexSort">
                <p><span>Showing 1-12</span> out of 36 products</p>
                <div className="shopCategory-sort">
                Sort by <FontAwesomeIcon icon = {faCaretDown} className = "drop-icon"/>
            </div>
            </div>
            <div className="shopCategory-products">
                {
                    all_products.map((item, i) => {
                        if(props.category === item.category){
                            return <Item key = {i} id = {item.id} image = {item.image} name = {item.name} new_price = {item.new_price} old_price = {item.old_price} />
                        }
                        else{
                            return null;
                        }
                    })
                }
            </div>
            <div className="shopCategory-loadMore">
                Explore More
            </div>
        </div>
    )
}

export default ShopCategory;