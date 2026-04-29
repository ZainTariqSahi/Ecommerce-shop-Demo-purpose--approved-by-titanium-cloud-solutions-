import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Footer from '../../components/footer/Footer';
import Header from '../../components/header/Header';
import Categories from '../../screens/categories/Categories';
import Checkout from '../../screens/checkout/Checkout';
import CheckoutTabs from '../../screens/checkout/CheckoutTabs';
import Home from '../../screens/home/Home';
import ProductDetail from '../../screens/productDetail/ProductDetail';
import ShippingDetails from '../../screens/shippingDetails/ShippingDetails';
import AddProducts from '../../components/productDetail/AddProducts';
import Dashboard from "../../screens/dashboard/Dashboard"
import UserOrders from '../../screens/userOrders/UserOrders';
import Wallet from '../../screens/Wallet/Wallet';



const MainRoutes = () => {
    return (
        <BrowserRouter>
            <Header />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/myorders" element={<UserOrders />} />
                <Route path="/category/:id" element={<Categories />} />
                {/*<Route path="/catagory/:id" element={<Categorys />} /> */}
                {/* <Route path="/category/:id" element={<Categories />} /> */}
                <Route path="/subcategory/:id" element={<Categories />} />
                {/* <Route path="/product/:id" element={<ProductDetail />} /> */}
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/addproduct" element={<AddProducts />} />
                <Route path="/addproduct/:id" element={<AddProducts />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/checkoutTabs" element={<CheckoutTabs />} />
                <Route path="/shippingdetail" element={<ShippingDetails />} />
                <Route path="/dashboard" element={<Dashboard />} />
                 {/* <Route path="/wallet" element={<Wallet />} /> */}
            </Routes>
            <Footer />
        </BrowserRouter>
    );
};

export default MainRoutes;
