import { Button, useDisclosure } from '@chakra-ui/react';
import React from 'react';
import {
    Drawer,
    DrawerBody,
    DrawerFooter,
    DrawerHeader,
    DrawerOverlay,
    DrawerContent,
    DrawerCloseButton,
} from '@chakra-ui/react'
import { HamburgerIcon } from '@chakra-ui/icons'
import AllCategories from '../../header/AllCategories';
import Categorys from '../../../components/home/heroSection/Categorys'


const CategorysDrawer = () => {
    const { isOpen, onOpen, onClose } = useDisclosure()
    const btnRef = React.useRef()
    return (
        <>
            <Button ref={btnRef} variant='ghost' size='md' color={'#368CCD'} onClick={onOpen}>
                <HamburgerIcon />
            </Button>
            <Drawer
                isOpen={isOpen}
                placement='right'
                
                onClose={onClose}
                finalFocusRef={btnRef}
                bgColor={'#368CCD'}

            >
                <DrawerOverlay />
                <DrawerContent  bgColor={'#368CCD'} >
                    <DrawerCloseButton  color={'white'}  />
                    <DrawerBody marginTop={'10'} bgColor={'#368CCD'}>
                        {/* <AllCategories isCategorysDrawer={true} /> */}
                        <Categorys   />
                    </DrawerBody>
                </DrawerContent>
            </Drawer>
        </>
    );
};

export default CategorysDrawer;
