import { 
  searchProductsInShopServices
 } from '../../services/shop';
import {
     SEARCH_PRODUCTS_IN_SHOP,
     SHOP_ERROR,
     SHOP_LOADING
     } from './constants';


export const searchProductInShop = payload => async dispatch => {
  try {
    dispatch({ type: SHOP_LOADING });
    const { data } = await searchProductsInShopServices(payload);
    dispatch({ type: SEARCH_PRODUCTS_IN_SHOP, payload: data });
  } catch (error) {
    dispatch({ type: SHOP_ERROR, payload: error.message });
  }
};
