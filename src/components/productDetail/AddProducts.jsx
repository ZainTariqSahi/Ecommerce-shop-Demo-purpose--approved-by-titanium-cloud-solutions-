import React, { useEffect } from 'react';
import {
    Box,
    Flex,
    FormControl,
    Heading,
    Input,
    Button,
    FormLabel,
    Select,
    Center,
    VStack,
    Textarea,
    useToast,
} from '@chakra-ui/react';
import { faCameraRetro } from '@fortawesome/free-solid-svg-icons';
import { Avatar } from '@chakra-ui/react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { addProducts } from '../../actions/products/products';
import { useParams } from 'react-router';
import axios from 'axios';
import ErrorToaster from '../../utils/toaster/error/ErrorToaster';
import { faEdit } from '@fortawesome/free-regular-svg-icons';
import SuccessToaster from '../../utils/toaster/success/SuccessToaster';

const AddProducts = () => {
    const [data, setData] = useState(null);
    console.log("🚀 ~ file: AddProducts.jsx ~ line 28 ~ AddProducts ~ data", data)

  const { id } = useParams();

  useEffect(() => {

    const callAPI = async () => {
      try {
        const payload = {
          product_id: id,
          pageNumber: '1',
        };

        const res = await axios.post('/shop/searchByProductId', payload);
        setData(res.data[0]);
      } catch (error) {
        ErrorToaster(toast, error.message)
      }
    }
    callAPI()
  }, [id]);
  useEffect(() => {
      if (data) {
          setName(data.name)
          setPrice(data.price)
          setOrigin(data.origin)
          setInventory(data.inventory)
          setcategory(data.cetagories)
          setDiscription(data.description)
          setSub_categories(data.subcetagory_id)
      }
  }, [data]);
  

    const dispatch = useDispatch();

    const { loading } = useSelector(s => s.Products);
    const { categories } = useSelector(s => s.Categories);

    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [origin, setOrigin] = useState('');
    const [inventory, setInventory] = useState('');
    const [category, setcategory] = useState('');
    console.log(
        '🚀 ~ file: AddProducts.jsx ~ line 36 ~ AddProducts ~ category',
        category
    );
    const [description, setDiscription] = useState('');
    const [sub_categories, setSub_categories] = useState('');

    const toast = useToast()

    const handleSubmit = async event => {
        event.preventDefault();
        const payload = {
            name,
            image:
                'https://media.istockphoto.com/photos/laptop-computer-with-blue-pink-lighting-and-blank-screen-place-on-picture-id1292038829?b=1&k=20&m=1292038829&s=170667a&w=0&h=L8DhcSOFS3BZdCHN6ldjumqQBw0J2kk7mBagO5io5jM=',
            description,
            price: +price,
            origin,
            inventry: +inventory,
            user_id: '61d6bdc00b936a2cf96de2ca',
            product_id:'61f38c7bab5006fb400cab4a',
            cetagories: category,
            subcetagory_id: sub_categories,
            shopId: '61e8fb49c33ac1686da75544',

        };
        if (id) {
            try {
                await axios.put('/product/updateProduct', payload);
                SuccessToaster(toast, "Product is updated succesfully")
            } catch (error) {
                ErrorToaster(toast, error.message)
            }

        } else {
            dispatch(addProducts(payload, toast));
            
        }
    };
    
    return (
        <VStack width={'full'} bgColor={'gray.100'} py={'10'}>
            <Heading> ADD PRODUCTS</Heading>
            <Box display={'flex'} position={'relative'}>
                <Avatar
                    size="xl"
                    name="Dan Abrahmov"
                    src="https://bit.ly/dan-abramov"
                />

                <Box position={'absolute'} marginLeft={{base:"7vw",md:"",lg:"5.5vw"}} marginTop={'11vh'}>
                    <Center w="35px" h="35px" borderRadius={'full'} bg="lightblue">
                        <FontAwesomeIcon size={'lg'} icon={faCameraRetro} color="black" />
                    </Center>
                </Box>
            </Box>

            <form onSubmit={handleSubmit} style={{ width: '100%', marginTop: '5%' }}>
                <Flex
                    height={'max-content'}
                    paddingRight={'25%'}
                    paddingLeft={'25%'}
                    flexWrap={'wrap'}
                    justifyContent={'space-between'}
                >
                    <FormControl mb={'2'} width={{ base: '100%', lg: '45%' }} isRequired>
                        <FormLabel>Name</FormLabel>
                        <Input
                            required
                            variant="filled"
                            placeholder="Your Name"
                            bgColor="white"
                            id="name"
                            type="name"
                            value={name}
                            onChange={event => setName(event.currentTarget.value)}
                        />
                    </FormControl>

                    <FormControl mb={'2'} width={{ base: '100%', lg: '45%' }} isRequired>
                        <FormLabel htmlFor="price">Price</FormLabel>
                        <Input
                            id="price"
                            variant="filled"
                            placeholder="Price"
                            bgColor="white"
                            type="number"
                            value={price}
                            onChange={event => setPrice(event.currentTarget.value)}
                        />
                    </FormControl>
                    <FormControl mb={'2'} width={{ base: '100%', lg: '45%' }} isRequired>
                        <FormLabel htmlFor="origin">Origin</FormLabel>
                        <Input
                            required
                            variant="filled"
                            placeholder="origin"
                            bgColor="white"
                            id="origin"
                            type="origin"
                            value={origin}
                            onChange={event => setOrigin(event.currentTarget.value)}
                        />
                    </FormControl>
                    <FormControl mb={'2'} width={{ base: '100%', lg: '45%' }} isRequired>
                        <FormLabel htmlFor="inventory">Inventor</FormLabel>
                        <Input
                            id="inventory"
                            variant="filled"
                            placeholder="Inventor"
                            bgColor="white"
                            type="number"
                            value={inventory}
                            onChange={event => setInventory(event.currentTarget.value)}
                        />
                    </FormControl>
                    <FormControl mb={'2'} width={{ base: '100%', lg: '45%' }} isRequired>
                        <FormLabel htmlFor="origin">Category</FormLabel>
                        <Select
                            value={category}
                            onChange={e => setcategory(e.target.value)}
                            placeholder="Please select category"
                            marginTop={'2'}
                            variant="filled"
                            bgColor="white"
                        >
                            {categories?.map((data, index) => (
                                <option key={index} value={data._id}>
                                    {data.name}
                                </option>
                            ))}
                        </Select>
                    </FormControl>
                    <FormControl mb={'2'} width={{ base: '100%', lg: '45%' }} isRequired>
                        <FormLabel htmlFor="origin">Sub Category</FormLabel>
                        <Select
                            value={sub_categories}
                            onChange={e => setSub_categories(e.target.value)}
                            placeholder="Please select sub category"
                            marginTop={'2'}
                            variant="filled"
                            bgColor="white"
                        >
                            {categories?.map(data =>
                                data._id === category
                                    ? data?.sub_categories.map((subCat, index) => (
                                        <option key={index} value={subCat._id}>
                                            {subCat.name}
                                        </option>
                                    ))
                                    : null
                            )}
                        </Select>
                    </FormControl>

                    <FormControl mb={'2'} width={'full'} isRequired>
                        <FormLabel htmlFor="origin">Add Description</FormLabel>
                        <Textarea
                            id="inventory"
                            variant="filled"
                            placeholder="Inventory"
                            bgColor="white"
                            type="Inventor"
                            value={description}
                            onChange={e => setDiscription(e.target.value)}
                        />
                    </FormControl>
                    <Button
                    width={'100%'}
                    marginTop={'2'}
                    justifyContent={'center'}
                    alignItems={'center'}
                    type="submit"
                    colorScheme={'blue'}
                    // isLoading={loading}
                    
                  >
                    { id? (
                        'Edit Product'
                    ) 
                    : (
                      'SUBMIT'
                    )}
                  </Button>
                </Flex>
            </form>
        </VStack>
    );
};

export default AddProducts
