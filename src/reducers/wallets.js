import { GET_USER_WALLET, WALLET_ERROR, WALLET_LOADING } from "../actions/wallets/constant";

const initialState = {
    loading: false,
    wallets: null,
    error: null,
};

export const Wallets = (state = initialState, { type, payload }) => {
    switch (type) {
        case WALLET_LOADING:
            return { ...state, loading: true };

        case GET_USER_WALLET:
            return { ...state, loading: false, wallets: payload };

        case WALLET_ERROR:
            return { ...state, loading: false };

        default:
            return state;
    }
};
