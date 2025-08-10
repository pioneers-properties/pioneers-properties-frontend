import React from "react";
import DeveloperCardDetails from '../../../components/global-components/developer-card-details/DeveloperCardDetails';

const DeveloperItem = ({ 
    item,
    relatedProjects,
    relatedProperties,
     }) => {
    return (
        <DeveloperCardDetails 
            item={item}
            relatedProjects={relatedProjects}
            relatedProperties={relatedProperties}
        />
    );
};

export default DeveloperItem;