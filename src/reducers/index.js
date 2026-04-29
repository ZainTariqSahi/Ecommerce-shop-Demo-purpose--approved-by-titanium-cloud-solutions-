import { combineReducers } from 'redux';
import { Auth } from './auth';
import { Categories } from './categories';
import { Products } from './products';
import { Wallets } from './wallets';
import { Shop } from './shop';
export const rootReducer = combineReducers({
    Categories,
    Wallets,
    Products,
    Auth,
    Shop,
});
