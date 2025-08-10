import React, { useContext } from 'react';
import { Box } from '@mui/material';
import { Context } from '../../../context/Context';

const ItemTypes = ({ item, itemType }) => {
    // App Context
    const { colors, t, isLTR } = useContext(Context);
    return (
        <Box className="p-6 w-full flex flex-row justify-between items-center"
            style={{ 
                direction: isLTR ? 'ltr' : 'rtl', 
            }}
        >
             <span 
                className='item-font'
                style={{
                    borderBottom: `1px solid ${colors.grey[500]}`,
                }}
            >{t(itemType)}
            </span>
            <Box className="flex flex-row justify-evenly items-center">
                <span
                    className="item-font"
                    style={{
                    borderBottom: `1px dashed ${colors.grey[500]}`,
                    }}
                >
                    {(item?.itemTypes || []).join(", ")}
                </span>
            </Box>

        </Box>
    );
};

export default ItemTypes;
