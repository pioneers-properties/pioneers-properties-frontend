import React, { useEffect, useState } from 'react';
import { Box } from '@mui/material';
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { 
  getProperty, 
  selectProperty, 
  selectIsLoading, 
  getRelatedProperties,
  commentItem,
  replyItem,
  editComment,
  deleteComment,
 } from "../../../redux/features/property/propertySlice";
import PropertyItem from "./PropertyItem";
import ItemSpinner from "../../../components/global-components/ItemSpinner";


const Property = () => {
    const { id } = useParams();
    
    const dispatch = useDispatch();
    
    const [property, setproperty] = useState();
    const relatedProperties = useSelector((state) => state.property.relatedProperties);
    
    const propertyItem = useSelector(selectProperty);
    const isLoading = useSelector(selectIsLoading);
    
    // getproperty
    useEffect(() => {
        dispatch(getProperty(id));
    }, [dispatch, id]);

      useEffect(() => {
        if (propertyItem) {
          setproperty(propertyItem);
            if (propertyItem.itemType && id) { // Ensure itemType and id exist before fetching related blogs
                dispatch(getRelatedProperties({ itemType: propertyItem.itemType, propertyId: id }));
            }
        }
    }, [propertyItem, dispatch, id]);

    // Show loader while fetching data
    if (isLoading || !property) {
        return (
            <Box className="flex justify-center items-center w-full">
                <ItemSpinner itemPath="/properties" relatedItems={relatedProperties} />
            </Box>
        );
    }

  return (
      <Box className='mt-3' id="property">
          <PropertyItem 
            relatedItems={relatedProperties} 
            item={property} 
            commentItem={commentItem}
            replyItem={replyItem}
            editItemComment={editComment}
            deleteItemComment={deleteComment}
             />
      </Box>
    );
  };

export default Property;