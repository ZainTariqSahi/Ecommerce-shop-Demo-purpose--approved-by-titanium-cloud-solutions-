import React, { useEffect } from 'react';
import {
    Accordion,
    AccordionItem,
    AccordionButton,
    AccordionPanel,
    AccordionIcon,
    Box,
    Stack,
    UnorderedList,
    ListItem,
    Divider,
} from '@chakra-ui/react';
import { ChevronDownIcon, ChevronRightIcon } from '@chakra-ui/icons';
import { useDispatch } from 'react-redux';
import { getCategories } from '../../../actions/categories/categories';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router';

const Categorys = () => {
    const nav = useNavigate();

    const { categories } = useSelector(s => s.Categories);

    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(getCategories());
    }, []);

    return (
        <Stack color={'white'} bgColor={'#368CCD'} flex={'1'}>
            <Accordion allowMultiple>
                {categories?.map((data) => (
                    <AccordionItem key={data?._id} fontSize={'xs'}>
                        {({ isExpanded }) => (
                            <>
                                <h2>
                                    <AccordionButton fontSize={'xs'}>
                                        <Box flex="1" textAlign="left">
                                            {data?.name}
                                        </Box>
                                        {isExpanded ? (
                                            <ChevronDownIcon fontSize="12px" />
                                        ) : (
                                            <ChevronRightIcon fontSize="12px" />
                                        )}
                                    </AccordionButton>
                                </h2>
                                <AccordionPanel pb={4}>
                                    <UnorderedList>
                                        {data?.sub_categories?.map((subdata, index) => (
                                            <>
                                                <ListItem
                                                    key={index}
                                                    cursor={'pointer'}
                                                    onClick={() => nav(`/subcategory/${subdata?._id}`)}
                                                >
                                                    {subdata.name}
                                                </ListItem>
                                            </>
                                        ))}
                                    </UnorderedList>
                                </AccordionPanel>
                            </>
                        )}
                    </AccordionItem>
                ))}
            </Accordion>
        </Stack>
    );
};

export default Categorys;
