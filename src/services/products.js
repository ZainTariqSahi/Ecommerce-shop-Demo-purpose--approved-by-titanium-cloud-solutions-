import axios from 'axios';

export const getProductsServices = (payload) => axios.post('/shop/searchProduct', payload);

export const addProductsServices = payload => axios.post('/shop/addProduct', payload);

export const getMyCartProductsServices = payload => axios.post('/product/getMyCardProducts', payload);

export const getProductReviewServices = payload => axios.post('/reviews/getProductReviews', payload);

export const submitRattingServices = payload => axios.post('/reviews/submitRatting', payload);

export const editProductInCartServices = payload => axios.post('/product/editProductInCard', payload);

export const removeProductInCardServices = payload => axios.post('/product/removeProductInCard', payload);

export const addProductInCardServices = payload => axios.post('/product/addProductInCard', payload);

export const searchProductServices = payload => axios.post('/shop/searchProduct', payload);

// export const getMostSellingProductOftheMonthServices = payload => axios.get('/shop/getMostSellingProductOftheMonth', payload);

export const getMostSellingProductOftheMonthServices = payload => axios.get('/product/getTopTenSellers', payload);

export const getTopSeller = payload => axios.get('/product/getTopSeller', payload);
