import axios from 'axios';

export const searchProductsInShopServices = (payload) => axios.post('/shop/searchProductsInShop', payload);