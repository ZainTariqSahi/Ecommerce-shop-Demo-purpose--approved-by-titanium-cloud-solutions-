import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalCloseButton,
  VStack,
  Button,
  useDisclosure,
  Image,
  Text,
  Flex,
  Stack,
  Divider,
  Input,
  InputGroup,
  InputRightAddon
} from '@chakra-ui/react'
import React from 'react';
import successlogo from '../../assets/images/success-icon.png'


const ShippingModal = () => {
  const { isOpen, onOpen, onClose } = useDisclosure()
  return (
    <VStack  borderRadius={'full'}>

      <Button onClick={onOpen}>Place Order</Button>

      <Modal isOpen={isOpen} onClose={onClose}>
        <ModalOverlay />
        <ModalContent>
          <ModalCloseButton />
          <Stack padding={'5'}>
            <Flex direction={'column'} alignItems={'center'} justifyContent={'center'}>
              <Image height={'7vmax'} src={successlogo} />
              <Text padding={'2'} fontSize={'xl'} fontWeight={'bold'} color={'blue'}>Congratulations</Text>
              <Text padding={'2'}>Successfully sent to</Text>
              <Text fontWeight={'bold'}>Transaction Id</Text>
              <InputGroup justifyContent={'center'} size='sm'>
                <Input w={'70%'} isReadOnly='true' placeholder='f65wv7utqt87' />
                <InputRightAddon children='copy' />
              </InputGroup>
            </Flex>
            <Divider orientation='horizontal' />
            <Text textAlign={'center'} padding={'1'}>Send via Email</Text>
            <InputGroup justifyContent={'center'} size='sm'>
                <Input  bgcolor={'#eef9f7'} w={'70%'} isReadOnly='true' placeholder='567899922'  />
              </InputGroup>
              <Divider orientation='horizontal' />
              <Text textAlign={'center'} 
              fontSize={'9px'} padding={'1'}>Your Transection is done on 21 jan 2020 via ATM </Text>
              <Flex justifyContent={'space-evenly'} padding={'3'} > 
                <Button color={'#368CCD'} cursor={'pointer'} width={{base:"17", lg:'8vw'}} 
                fontSize={{base:"13px" ,lg:"15px"}}>Send Again</Button>
                <Button color={'#368CCD'} cursor={'pointer'} width={{base:"19", lg:'8vw'}}>Done</Button>
              </Flex>

          </Stack>
        </ModalContent>
      </Modal>
    </VStack>
  );
}

export default ShippingModal
