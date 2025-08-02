import "./Item.css";
import { useNavigate } from "react-router-dom";

const Item = (props) => {
    const navigate = useNavigate();

    const onItemClick = () => {
        navigate(`/product/${props.id}`)
    }

    return(
        <div className="item" onClick = {onItemClick}>
            <img src = {props.image} />
            <p>{props.name}</p>
            <div className="item-prices">
                <span className="item-new-price">${props.new_price}</span>
                <span className="item-old-price">${props.old_price}</span>
            </div>
        </div>
    )
}

export default Item;