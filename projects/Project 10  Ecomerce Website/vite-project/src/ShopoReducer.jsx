export let initialState = {
  // in product lagu soo daro in product laga bixiyo 
    products : [],
    total: 0,
};

// state waa data products iyo totoal 
// action shaqada aa ka qawaneysi waa maxay  add and remove etc
// action wuxuu wataa type iyo payload
// type shaqada nooceeda
// payload data shaqada laguu qawanaayo 

let shopReducer = (state, action) => {
  let { type, payload } = action;
  switch (type) {
    // type shaqada add  to cart
    case "ADD_TO_CART": 
      return {
        // products hore soo qaad 
        ...state,
        // data cusub ku dar
        products: payload.products,
      };
    case "REMOVE_FROM_CART":
      return {
        ...state,
        products: payload.products,
      };
    case "CALCULATE_TOTAL_PRICE":
        return{
            ...state,
            total: payload
        }
    case "CLEAR CART":
      return initialState
    default:
      throw new Error("Unknown reducer");
  }
};


export default  shopReducer