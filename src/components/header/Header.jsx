import {
    Box,
    HStack,
    Image,
    InputGroup,
    InputRightElement,
    Spacer,
    Text,
    VStack,
    Stack,
    Button,
} from '@chakra-ui/react';
import React, { useEffect } from 'react';
import { Input } from '@chakra-ui/react';
import { Search2Icon } from '@chakra-ui/icons';
import iconMenu from '../../assets/images/iconMenu.svg';
import basket from '../../assets/images/basket.svg';
import Vector from '../../assets/images/Vector.svg';
import Elextra from '../../assets/images/Elextra.svg';
import { Center } from '@chakra-ui/react';
import CategorysDrawer from '../home/heroSection/CategorysDrawer';
import { useNavigate } from 'react-router';
import { useSelector } from 'react-redux';
import { getMyCartProducts } from '../../actions/products/products';
import { useDispatch } from 'react-redux';
import AuthenticationModal from '../Medal/AuthenticationModal';

const Header = () => {
    const nav = useNavigate();

    const dispatch = useDispatch()

    const { user } = useSelector(s => s.Auth);

    const { productInCart } = useSelector(s => s.Products);
    const { favouratProduct } = useSelector(s => s.Products)
    const clickHandler = () => {
        if (user) {
            //    open pop up here to authenticate user
        } else {
            window.location.href = 'https://vyzmo.com/';
        }
    };

    // useEffect(() => {
    //     payload = {
    //         cart
    //     }
    //     dispatch(getMyCartProducts())
    // }, []);


    return (
        <VStack w={'full'}>
            <HStack
                bgColor={'#368CCD'}
                h={'10vh'}
                alignItems={'center'}
                justifyContent={'center'}
                w={'full'}
            >
                <Image
                    src="https://vyzmo.com/themes/youplay/img/menu-icons/center_logo1.png"
                    boxSize="30px"
                />
                <Text color={'white'} fontWeight={'medium'} letterSpacing={'7px'}>
                    VYZMO STORE
                </Text>
            </HStack>
            <Stack
                justifyContent={'space-between'}
                w={'full'}
                px={{ base: '8', md: '14', lg: '28' }}
                pt={'2'}
                pb={'3'}
                direction={['column', 'column', 'row']}
                spacing={'10'}
                alignItems={'center'}
            >
                <HStack spacing={'2'} onClick={() => nav('/')} cursor={'pointer'}>
                    <Image boxSize={'20px'} src={Vector} />
                    <Image src={Elextra} />
                </HStack>
                <InputGroup border={'#368CCD'} w={'full'}>
                    <Input
                        placeholder="Search here..."
                        borderRadius={'full'}
                        bgColor={'#F1F1F1'}
                    />
                    <InputRightElement children={<Search2Icon color="#368CCD" />} />
                </InputGroup>
                <Stack
                    spacing={{base: '4', md: '8'}}
                    w={{ base: 'full', md: 'auto' }}
                    direction={'row'}
                    alignItems={'center'}
                    justifyContent={'space-between'}
                >
                    <Image boxSize={'20px'} src={iconMenu} />
                    <Center onClick={() => nav('/checkout')} position={'relative'} borderRadius={'full'} boxSize={{base: '25px', md: '45px'}} cursor={'pointer'} >
                        <Image w={{base: '25px', md: '50px'}} maxW={'25px'} h={{base: '25px', md: '50px'}} src={basket} alt="checkout" />
                        <Box
                            as="span"
                            fontWeight="bold"
                            position={'absolute'}
                            bgColor={'#368CCD'}
                            color={'white'}
                            textAlign={'center'}
                            px={'2'}
                            py={'0.5'}
                            fontSize={'10px'}
                            borderRadius={'full'}
                            right={'-2'}
                            top={'-1'}
                        >
                            {productInCart ? productInCart.length : '0'}
                        </Box>
                    </Center>
                    <AuthenticationModal bgColor={'transparent'} color={'#368CCD'} buttonText={'Dashboard'} />
                    <Box d={{ base: 'block', md: 'block', lg: 'none' }}>
                        <CategorysDrawer />
                    </Box>
                </Stack>
            </Stack>
        </VStack>
    );
};

export default Header;
