import React, { useContext } from 'react';
import { Context } from '../../../context/Context';
import ItemCardDetails from '../../../components/global-components/item-card-details/ItemCardDetails';


const PropertyItem = ({ 
    item,
    relatedItems,
    commentItem,
    replyItem,
    editItemComment,
    deleteItemComment,
     }) => {
    const { 
        propertyTypeKeyMap,
        addPropertyToFavorites,
        removePropertyFromFavorites,
        userPropertyFavorites,
        onRate,
        rating,
        setRating,
     } = useContext(Context);

     
    return (
        <ItemCardDetails 
            item={item}
            relatedItems={relatedItems}
            relatedItem="properties"
            itemDocuments="propertyDocuments"
            RelatedItemPath="/property"
            commentItem={commentItem}
            replyItem={replyItem}
            editItemComment={editItemComment}
            deleteItemComment={deleteItemComment}
            itemTypeKeyMap={propertyTypeKeyMap}
            itemTypes="propertyTypes"
            itemType="propertyType"
            similarItems="similarListings"
            addItemToFavorites={addPropertyToFavorites}
            removeItemFromFavorites={removePropertyFromFavorites}
            userItemFavorites={userPropertyFavorites}
            onRate={onRate}
            rating={rating}
            setRating={setRating}
        />
    );
};

export default PropertyItem;