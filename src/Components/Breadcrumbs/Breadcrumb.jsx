import "./Breadcrumb.css";

const Breadcrumb = (props) => {
    const {product} = props;
    return(
        <div className = "breadcrum">
            HOME / SHOP / {product.category} / {product.name}
        </div>
    )
}

export default Breadcrumb;