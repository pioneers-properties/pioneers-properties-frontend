import React from 'react';
import { ItemCard } from '../../../components/portfolio-components/item-card/ItemCard';

export const CardBlog = ( { 
    _id,
    image, 
    name, 
    category,
    shortenText,
} )=>{
    return (
        <ItemCard 
            _id={_id}
            image={image}
            name={name}
            category={category}
            shortenText={shortenText}
            detailsLink={`/blog/${_id}`}
        />
    )
}

