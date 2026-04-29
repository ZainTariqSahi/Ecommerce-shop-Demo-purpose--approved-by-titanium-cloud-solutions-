import { Stack, Text, Box } from '@chakra-ui/react';
import { faFireAlt } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router';

const AllCategories = ({ isCategorysDrawer, id }) => {
    const nav = useNavigate();
    const { categories } = useSelector(s => s.Categories);

    // useEffect(() => {
    //     categories?.map((data, index) =>
    //         data.sub_categories.map(subData =>
    //             subData._id === id
    //                 ? console.log(
    //                     'id',
    //                     id,
    //                     data.sub_categories.map(data => data)
    //                 )
    //                 : null
    //         )
    //     );
    // }, []);

    return (
        <Stack
            direction={isCategorysDrawer ? 'column' : 'row'}
            height={isCategorysDrawer ? 'auto' : '8vh'}
            spacing={isCategorysDrawer ? '5' : '10'}
            justifyContent={'space-evenly'}
            paddingTop={isCategorysDrawer ? '5%' : '1%'}
            alignItems={isCategorysDrawer ? 'flex-start' : 'center'}
            fontSize={'12px'}
            width={'full'}
        // d={{base: 'none', md: 'none', lg: 'flex'}}
        >
            {categories?.map(data =>
                data.sub_categories.map(subData =>
                    subData._id === id
                        ? data?.sub_categories?.map(subData => (
                            <Box
                                key={subData?._id}
                                onClick={() => nav(`/subcategory/${subData?._id}`)}
                                cursor={'pointer'}
                            >
                                <Text color="#4D4D4D">{subData.name}</Text>
                            </Box>
                        ))
                        : null
                )
            )}
            <Box>
                <Text color="#4D4D4D" fontWeight={'bolder'}>
                    {' '}
                    <FontAwesomeIcon icon={faFireAlt} /> HOT DEALS
                </Text>
            </Box>

            {/* <i class="fas fa-fire-alt"></i> */}
        </Stack>
    );
};
export default AllCategories;
