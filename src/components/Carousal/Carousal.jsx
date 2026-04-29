import React from 'react';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import Slider from 'react-slick';
import { Image, Box, Text, Center } from '@chakra-ui/react';
import sliderimg1 from '../../assets/images/heroone.jpeg';
import sliderimg2 from '../../assets/images/herotow.jpeg';
import sliderimg3 from '../../assets/images/herothree.jpeg';
const Carousal = () => {
  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    centerMode: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000
  };
  return (
    <Slider {...settings}>
      <Center h={'60vh'} w={'full'} px={'2'}>
        <Box
          bgPos={'center'}
          bgRepeat={'no-repeat'}
          bgSize={'cover'}
          bgImage={sliderimg1}
          borderRadius={'lg'}
          w={'full'}
          h={'full'}
        ></Box>
      </Center>
      <Center h={'60vh'} w={'full'} px={'2'}>
        <Box
          bgPos={'center'}
          bgRepeat={'no-repeat'}
          bgSize={'cover'}
          bgImage={sliderimg2}
          borderRadius={'lg'}
          w={'full'}
          h={'full'}
        ></Box>
      </Center>
      <Center h={'60vh'} w={'full'} bgColor={'white'} px={'2'}>
        <Box
          bgPos={'center'}
          bgRepeat={'no-repeat'}
          bgSize={'cover'}
          bgImage={sliderimg3}
          borderRadius={'lg'}
          w={'full'}
          h={'full'}
        ></Box>
      </Center>
      <Center h={'60vh'} w={'full'} bgColor={'white'} px={'2'}>
        <Box
          bgPos={'center'}
          bgRepeat={'no-repeat'}
          bgSize={'cover'}
          bgImage={sliderimg1}
          borderRadius={'lg'}
          w={'full'}
          h={'full'}
        ></Box>
      </Center>
      <Center h={'60vh'} w={'full'} bgColor={'white'} px={'2'}>
        <Box
          bgPos={'center'}
          bgRepeat={'no-repeat'}
          bgSize={'cover'}
          bgImage={sliderimg2}
          borderRadius={'lg'}
          w={'full'}
          h={'full'}
        ></Box>
      </Center>
    </Slider>
  );
};

export default Carousal;
