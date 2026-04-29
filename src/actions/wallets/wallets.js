import axios from "axios";
import { getUserWalletServices } from "../../services/send";
import { GET_USER_WALLET, WALLET_ERROR, WALLET_LOADING } from "./constant";



export const getUserWallets = (payload) => async dispatch => {
    try {
        dispatch({ type: WALLET_LOADING });
        const { data } = await axios.post('/api/v1/transaction/user_available_balance', payload)
        console.log(res.data);
        dispatch({ type: GET_USER_WALLET, payload: res.data });

    } catch (error) {
        dispatch({ type: WALLET_ERROR, payload: error?.message });

    }
};