import { createContext, useContext} from "react";
import all_products from "../Components/Assets/all_product";

const ShopContext = createContext(null);

const ShopContextProvider = ({children}) => {
    const contextVal = {all_products}
    return(
        <ShopContext.Provider value = {contextVal}>
            {children}
        </ShopContext.Provider>
    )
}

const useShopContext = () => {
    return useContext(ShopContext);
}

export {ShopContextProvider, useShopContext};
