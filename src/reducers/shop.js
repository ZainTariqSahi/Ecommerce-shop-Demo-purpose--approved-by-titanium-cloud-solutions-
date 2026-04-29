import { 
    SHOP_LOADING,
    SHOP_ERROR,
    SEARCH_PRODUCTS_IN_SHOP
 } from '../actions/shop/constants';
const initialState = {
  loading: false,
  error: null,
  products: null
};

export const Shop = (state = initialState, { type, payload }) => {
  switch (type) {
    case SHOP_LOADING:
      return { ...state, loading: true };

    case SEARCH_PRODUCTS_IN_SHOP:
        return { ...state, loading: false, products: payload };

    case SHOP_ERROR:
      return { ...state, loading: false };

    default:
      return state;
  }
};
