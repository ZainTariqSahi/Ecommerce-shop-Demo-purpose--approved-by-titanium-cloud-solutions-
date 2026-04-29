import { addCategoriesServices, getCategoriesServices } from '../../services/categories';
import {
    ADD_CATEGORIES,
    CATEGORIES_ERROR,
    CATEGORIES_LOADING,
    GET_CATEGORIES,
} from './constant';

export const getCategories = () => async dispatch => {
    try {
        dispatch({ type: CATEGORIES_LOADING });
        const { data } = await getCategoriesServices();
        console.log("🚀 ~ file: categories.js ~ line 13 ~ data", data)
        dispatch({ type: GET_CATEGORIES, payload: data });
    } catch (error) {
        dispatch({ type: CATEGORIES_ERROR, payload: error.message });
    }
};

export const addCategories = (payload) => async dispatch => {
    try {
        dispatch({ type: CATEGORIES_LOADING });
        const { data } = await addCategoriesServices(payload);
        dispatch({ type: ADD_CATEGORIES, payload: data });
    } catch (error) {
        dispatch({ type: CATEGORIES_ERROR, payload: error.message });
    }
};
