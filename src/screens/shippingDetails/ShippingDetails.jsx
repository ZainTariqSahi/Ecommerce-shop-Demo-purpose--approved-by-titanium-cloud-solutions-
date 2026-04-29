import { Stack } from '@chakra-ui/react';
import React, { useState } from 'react';
import ShippingForm from '../../components/shippingDetails/ShippingForm';
import ShippingOrder from '../../components/shippingDetails/ShippingOrder';

const ShippingDetails = () => {
    const [shippingDetail, setshippingDetail] = useState(null); 
    // console.log(shippingDetail)
    return (
        <Stack direction={{ base: 'column', lg: 'row' }} p={'20'} backgroundColor={'#F1F1F1'} width={'100%'} spacing={'10'}>
            <ShippingForm setshippingDetail = {(p)=>setshippingDetail(p)} />
            <ShippingOrder ShippingDetails={shippingDetail}/>
        </Stack>
    );
};

export default ShippingDetails;
