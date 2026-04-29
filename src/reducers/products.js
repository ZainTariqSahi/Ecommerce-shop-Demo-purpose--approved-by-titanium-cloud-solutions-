import {
  ADD_CART_PRODUCTS,
  ADD_PRODUCTS,
  GET_PRODUCTS,
  PRODUCTS_ERROR,
  PRODUCTS_LOADING,
  REMOVE_CART_PRODUCTS,
  SUBMITTING_PRODUCT_RATING,
  ADD_FAVOURAT_PRODUCT,
  INCREMENT_CART_PRODUCT,
  DECREMENT_CART_PRODUCT,
  ADD_INCREMENT,
  REMOVE_FAVOURAT_PRODUCT,
  GET_MOST_SELLING_PRODUCT_OF_THE_MONTH,
  NEW_SELLERS
} from '../actions/products/constant';

const initialState = {
  loading: false,
  products: null,
  productInCart: [],
  favouratProduct: [],
  topTenSellers: null,
  getNewSellers: null,
  error: null,
};

export const Products = (state = initialState, { type, payload }) => {
  switch (type) {
    case PRODUCTS_LOADING:
      return { ...state, loading: true };

    case GET_PRODUCTS:
      return { ...state, loading: false, products: payload };

    case ADD_PRODUCTS:
      return { ...state, loading: false };

    case ADD_CART_PRODUCTS:
      return {
        ...state,
        loading: false,
        productInCart: state.productInCart
          ? [...state.productInCart, payload]
          : [payload],
      };
    case REMOVE_CART_PRODUCTS:
      return {
        ...state,
        loading: false,
        productInCart: payload,
      };
    case ADD_FAVOURAT_PRODUCT:
      return {
        ...state,
        loading: false,
        favouratProduct: [...state.favouratProduct, payload],
      };
    case INCREMENT_CART_PRODUCT:

      return {
        ...state,
        loading: false,
        productInCart: state.productInCart.map(data =>
          data._id === payload ? { ...data, quantity: data.quantity + 1 } : data
        ),
      };


    case REMOVE_FAVOURAT_PRODUCT:
      return {
        ...state,
        loading: false,
        favouratProduct: payload,
      }
    case DECREMENT_CART_PRODUCT:
      return {
        ...state,
        loading: false,
        productInCart: state.productInCart.map(data =>
          data._id === payload ? { ...data, quantity: data.quantity - 1 } : data
        ),
      };

    case SUBMITTING_PRODUCT_RATING:
      return { ...state, loading: false };

    case GET_MOST_SELLING_PRODUCT_OF_THE_MONTH:
      return { ...state, loading: false, topTenSellers: payload };
    case NEW_SELLERS:
      return { ...state, loading: false, getNewSellers: payload };

    case PRODUCTS_ERROR:
      return { ...state, loading: false, error: payload };

    default:
      return state;
  }
};
