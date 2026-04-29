import {
    ADD_CATEGORIES,
    CATEGORIES_ERROR,
    CATEGORIES_LOADING,
    GET_CATEGORIES,
} from '../actions/categories/constant';

const initialState = {
    loading: false,
    categories: null,
    error: null,
};

export const Categories = (state = initialState, { type, payload }) => {
    switch (type) {
        case CATEGORIES_LOADING:
            return { ...state, loading: true };

        case GET_CATEGORIES:
            return { ...state, loading: false, categories: payload };

        case ADD_CATEGORIES:
            return { ...state, loading: false, };

        case CATEGORIES_ERROR:
            return { ...state, loading: false, error: payload };

        default:
            return state;
    }
};
