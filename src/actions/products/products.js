import { toast } from '@chakra-ui/react';
import {
    addProductInCardServices,
    addProductsServices,
    editProductInCartServices,
    getMostSellingProductOftheMonthServices,
    getMyCartProductsServices,
    getProductReviewServices,
    getProductsServices,
    getTopSeller,
    removeProductInCardServices,
    searchProductServices,
    submitRattingServices,
} from '../../services/products';
import ErrorToaster from '../../utils/toaster/error/ErrorToaster';
import SuccessToaster from '../../utils/toaster/success/SuccessToaster';
import {
    ADD_PRODUCTS,
    PRODUCTS_ERROR,
    PRODUCTS_LOADING,
    GET_PRODUCTS,
    GET_MY_CART_PRODUCTS,
    GET_PRODUCTS_REVIEW,
    EDIT_CART_PRODUCTS,
    REMOVE_CART_PRODUCTS,
    ADD_CART_PRODUCTS,
    SEARCH_CART_PRODUCTS,
    SUBMITTING_PRODUCT_RATING,
    GET_MOST_SELLING_PRODUCT_OF_THE_MONTH,
    ADD_FAVOURAT_PRODUCT,
    INCREMENT_CART_PRODUCT,
    DECREMENT_CART_PRODUCT,
    REMOVE_FAVOURAT_PRODUCT,
    NEW_SELLERS,
} from './constant';

export const getProducts = (payload) => async dispatch => {
    try {
        dispatch({ type: PRODUCTS_LOADING });
        const { data } = await getProductsServices(payload);
        dispatch({ type: GET_PRODUCTS, payload: data });
    } catch (error) {
        dispatch({ type: PRODUCTS_ERROR, payload: error.message });
    }
};

export const addProducts = (payload, toast) => async dispatch => {
    try {
        dispatch({ type: PRODUCTS_LOADING });
        const { data } = await addProductsServices(payload);
        dispatch({ type: ADD_PRODUCTS, payload: data });
        SuccessToaster(toast, "Your product is added successfully")
    } catch (error) {
        dispatch({ type: PRODUCTS_ERROR, payload: error.message });
        ErrorToaster(toast, error.message)
    }
};

export const getMyCartProducts = payload => async dispatch => {
    try {
        dispatch({ type: PRODUCTS_LOADING });
        const { data } = await getMyCartProductsServices(payload);
        dispatch({ type: GET_MY_CART_PRODUCTS, payload: data });
    } catch (error) {
        dispatch({ type: PRODUCTS_ERROR, payload: error.message });
    }
};

export const getProductReview = payload => async dispatch => {
    try {
        dispatch({ type: PRODUCTS_LOADING });
        const { data } = await getProductReviewServices(payload);
        dispatch({ type: GET_PRODUCTS_REVIEW, payload: data });
    } catch (error) {
        dispatch({ type: PRODUCTS_ERROR, payload: error.message });
    }
};

export const editProductInCart = payload => async dispatch => {
    try {
        dispatch({ type: PRODUCTS_LOADING });
        const { data } = await editProductInCartServices(payload);
        dispatch({ type: EDIT_CART_PRODUCTS, payload: data });
    } catch (error) {
        dispatch({ type: PRODUCTS_ERROR, payload: error.message });
    }
};

export const removeProductInCard = (payload, toast) => async dispatch => {
    console.log("🚀 ~ file: products.js ~ line 83 ~ payload", payload)
    try {
        dispatch({ type: PRODUCTS_LOADING });
        // const { data } = await removeProductInCardServices(payload);
        dispatch({ type: REMOVE_CART_PRODUCTS, payload });
        SuccessToaster(toast, 'Remove product from cart')
    } catch (error) {
        dispatch({ type: PRODUCTS_ERROR, payload: error.message });
    }
};

export const addProductInCart = (payload, toast) => async dispatch => {
    console.log("🚀 ~ file: products.js ~ line 93 ~ payload", payload)
    try {
        dispatch({ type: PRODUCTS_LOADING });
        dispatch({ type: ADD_CART_PRODUCTS, payload: payload });
        SuccessToaster(toast, "Your product is added in cart successfully")
    } catch (error) {
        dispatch({ type: PRODUCTS_ERROR, payload: error.message });
    }
};

export const addFavouriteProduct = (payload, toast) => async dispatch => {
    console.log("🚀 ~ file: products.js ~ line 108 ~ payload", payload)
    try {
        dispatch({ type: PRODUCTS_LOADING });
        dispatch({ type: ADD_FAVOURAT_PRODUCT, payload: payload });
        SuccessToaster(toast, 'This product added in your favourites')
    } catch (error) {
        dispatch({ type: PRODUCTS_ERROR, payload: error.message })
    }
}

export const removeFavouratProduct = (payload, toast) => async dispatch => {
    try {
        dispatch({ type: PRODUCTS_LOADING });
        dispatch({ type: REMOVE_FAVOURAT_PRODUCT, payload: payload });
        SuccessToaster(toast, 'Remove product from favourites')
    } catch (error) {
        dispatch({ type: PRODUCTS_ERROR, payload: error.message })
    }
}

export const incrementCartProduct = (id, toast) => async dispatch => {
    try {
        dispatch({ type: PRODUCTS_LOADING });
        dispatch({ type: INCREMENT_CART_PRODUCT, payload: id });
        // SuccessToaster(toast, "Your product is added in cart successfully")
    } catch (error) {
        dispatch({ type: PRODUCTS_ERROR, payload: error.message });
    }
}

export const decrementCartProduct = id => async dispatch => {
    try {
        dispatch({ type: PRODUCTS_LOADING });
        dispatch({ type: DECREMENT_CART_PRODUCT, payload: id });
        // SuccessToaster(toast, "Your product is added in cart successfully")
    } catch (error) {
        dispatch({ type: PRODUCTS_ERROR, payload: error.message });
    }
}

export const searchProduct = payload => async dispatch => {
    try {
        dispatch({ type: PRODUCTS_LOADING });
        const { data } = await searchProductServices(payload);
        dispatch({ type: SEARCH_CART_PRODUCTS, payload: data });
    } catch (error) {
        dispatch({ type: PRODUCTS_ERROR, payload: error.message });
    }
};

export const submitRatting = payload => async dispatch => {
    try {
        dispatch({ type: PRODUCTS_LOADING });
        const { data } = await submitRattingServices(payload);
        dispatch({ type: SUBMITTING_PRODUCT_RATING, payload: data });
    } catch (error) {
        dispatch({ type: PRODUCTS_ERROR, payload: error.message });
    }
};

export const getMostSellingProductOftheMonth = (payload) => async dispatch => {
console.log("🚀 ~ file: products.js ~ line 173 ~ payload", payload)
    try {
        dispatch({ type: PRODUCTS_LOADING });
        const { data } = await getMostSellingProductOftheMonthServices(payload);
        dispatch({ type: GET_MOST_SELLING_PRODUCT_OF_THE_MONTH, payload: data });
    } catch (error) {
        dispatch({ type: PRODUCTS_ERROR, payload: error.message });
    }
};

export const getNewSellers = (payload) => async dispatch => {
    try {
        dispatch({ type: PRODUCTS_LOADING });
        const { data } = await getTopSeller(payload);
        dispatch({ type: NEW_SELLERS, payload: data });
    } catch (error) {
        dispatch({ type: PRODUCTS_ERROR, payload: error.message });
    }
}
