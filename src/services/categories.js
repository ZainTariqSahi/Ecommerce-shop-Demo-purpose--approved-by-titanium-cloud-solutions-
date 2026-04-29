import axios from "axios";

export const getCategoriesServices = () => axios.get('/shop/getCategories');
export const addCategoriesServices = (payload) => axios.get('/shop/addCategories', payload);
// const { data } = await axios.post('/api/v1/transaction/user_available_balance', payload);
export const getUserWallet = (payload) => axios.get('/api/v1/transaction/user_available_balance', payload); 