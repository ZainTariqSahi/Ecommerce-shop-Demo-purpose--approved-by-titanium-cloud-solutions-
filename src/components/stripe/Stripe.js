import React from 'react';
import { Elements, ElementsConsumer } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import Checkout from './Checkout';

const Stripe = ({ amount, ShippingDetails }) => {
// console.log("🚀 ~ file: Stripe.js ~ line 7 ~ Stripe ~ ShippingDetails", ShippingDetails)
    
    const STRIPE_PUBLISHABLE_KEY = process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY;
    console.log("🚀 ~ file: Stripe.js ~ line 10 ~ Stripe ~ STRIPE_PUBLISHABLE_KEY", STRIPE_PUBLISHABLE_KEY)

    const stripePromise = loadStripe(STRIPE_PUBLISHABLE_KEY);
    return (
        <Elements stripe={stripePromise}>
            <ElementsConsumer>
                {({ stripe, elements }) => (
                    <Checkout ShippingDetails={ShippingDetails} amount={amount} stripe={stripe} elements={elements} />
                )}
            </ElementsConsumer>
        </Elements>
    );
};

export default Stripe;
