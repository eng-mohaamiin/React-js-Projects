import { createContext, useContext, useReducer } from "react";
import shopReducer, { initialState } from "./ShopoReducer";

let ShopContext = createContext(initialState);

export let ShoProvider = ({ children }) => {
  let [state, dispatch] = useReducer(shopReducer, initialState);

  // addToCart
  let addToCart = (product) => {
    let updateProduct = state.products.concat(product);
    calculateTotal(updateProduct);
    // dispatch and action same
    dispatch({
      type: "ADD_TO_CART",
      payload: {
        // products waxaa ku shubtaa updateProduct
        products: updateProduct,
      },
    });
  };

  // removeFromCart
  let removeFromCart = (product) => {
    // waxaa noo soo saartaa products walbo aan la mid aheyn product lasoo baasay
    let updateProduct = state.products.filter((p) => p.id !== product.id);
    calculateTotal(updateProduct);
    dispatch({
      type: "REMOVE_FROM_CART",
      payload: {
        products: updateProduct,
      },
    });
  };

  // calculate Total

  let calculateTotal = (products) => {
    let total = 0;
    products.forEach((product) => {
      total += Number(product.price);
    });
    dispatch({
      type: "CALCULATE_TOTAL_PRICE",
      payload: total,
    });
  };

  // clearCart
  let clearCart = (products) => {
    dispatch({
      type: "CLEAR CART",
      payload: initialState,
    });
  };

  // data lagaarsiinaayo 
  let values = {
    products: state.products,
    total: state.total,
    addToCart,
    removeFromCart,
    clearCart,
  };

  // privider waa in data available ka ahaata aplication oo dhan 
  return <ShopContext.Provider value={values}>{children}</ShopContext.Provider>;
};

let useShop = () => {
  let context = useContext(ShopContext);
  if (context === undefined) {
    throw new Error("Context must be used inside shopContext");
  }
  return context;
};

export default useShop;
