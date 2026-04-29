import { CardElement } from '@stripe/react-stripe-js';
import React, { useState } from 'react';
import axios from 'axios';
import { useSelector } from 'react-redux';
import { Box, Button, useToast } from '@chakra-ui/react';
import ErrorToaster from '../../utils/toaster/error/ErrorToaster';
import SuccessToaster from '../../utils/toaster/success/SuccessToaster';
import { useNavigate } from 'react-router';

const Checkout = ({ stripe, elements, amount, ShippingDetails }) => {
    const toast = useToast();
    console.log("🚀 ~ file: Checkout.js ~ line 12 ~ Checkout ~ ShippingDetails", ShippingDetails)

    const { productInCart } = useSelector(s => s.Products);
    console.log("🚀 ~ file: Checkout.js ~ line 15 ~ Checkout ~ productInCart", productInCart)

    const productsData = productInCart.map(ele => ({ quantity: ele.quantity, _id: ele._id }))

    const [loading, setloading] = useState(false);

    const CARD_ELEMENT_OPTIONS = {
        iconStyle: 'solid',
        hidePostalCode: true,
        style: {
            base: {
                iconColor: 'rgb(240, 57, 122)',
                color: 'rgb(240, 57, 122)',
                fontSize: '16px',
                fontFamily: '"Open Sans", sans-serif',
                fontSmoothing: 'antialiased',
                '::placeholder': {
                    color: '#CFD7DF',
                },
            },
            invalid: {
                color: '#e5424d',
                ':focus': {
                    color: '#303238',
                },
            },
        },
    };

    const handleSubmit = async event => {
        event.preventDefault();

        if (!stripe || !elements) {
            return;
        }

        if (!amount) {
            ErrorToaster(toast, 'Error in fetching bill');
            return;
        }

        if (!ShippingDetails) {
            ErrorToaster(toast, 'Kindly add shipping details');
            return;
        }

        const card = elements.getElement(CardElement);
        console.log("🚀 ~ file: Checkout.js ~ line 62 ~ Checkout ~ card", card)

        try {
            setloading(true);

            const { token } = await stripe.createToken(card);
            console.log("🚀 ~ file: Checkout.js ~ line 67 ~ Checkout ~ token", token)

            const payload = {
                delivery_address: ShippingDetails.addressval,
                email: ShippingDetails.emailval,
                token: token.id,
                amount: amount,
                currency:'USD',
                description:ShippingDetails?.commentval,
                product_ids: productsData
            };

            const {data} =  await axios.post('/payment/paymentProcessStripe', payload);
            setloading(false);
            SuccessToaster(toast, 'Transaction Id :' + data.transactionId);
        } catch (error) {
            setloading(false);
            ErrorToaster(toast, error?.response?.data?.message || error?.message);
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ justifyContent: 'center' }}>
            <Box
                alignItems={'center'}
                justifyContent={'center'}
                borderRadius={'lg'}
                boxShadow={'lg'}
                w="full"
                minH={'5vh'}
                p={'2'}
            >
                <CardElement options={CARD_ELEMENT_OPTIONS} />
            </Box>
            <Button

                mt={'4'}
                width={'full'}
                backgroundColor={'#368CCD'}
                height={'40px'}
                textAlign={'center'}
                color={'white'}
                size={'md'}
                isLoading={loading}
                type="submit"
                fontSize={'sm'}
            >
                PLACE ORDER
            </Button>
        </form>
    );
};

export default Checkout;
