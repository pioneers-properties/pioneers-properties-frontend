import { Box } from '@mui/material'
import React, { useContext, useState } from 'react'
import { Context } from '../../../context/Context'
import Amenities from '../../main-components/amenities/Amenities';
import { RiArrowDropUpFill } from "react-icons/ri";
import PropertyFloorPlanImageContent from '../floor-plan-image-content/PropertyFloorPlanImageContent';



const FloorPlanContents = ({
  item,
}) => {
  const { colors } = useContext(Context);
  const [open, setOpen] = useState(false);
  return (
    <Box className="flex flex-col">
      <Box className="flex flex-row justify-around items-center"
      >
        <Box className="flex flex-row items-center cursor-pointer w-1/2"
          onClick={ () => setOpen(!open)}>
          <Box className='flex flex-row'>
            <span className='ArrowForward'>
                <RiArrowDropUpFill 
                    style={{
                        transform: open ? "rotate(0deg)" : "rotate(180deg)" // Adjust rotation based on language
                    }} 
                    fontSize="18" 
                />
            </span>
          </Box>
          {item?.name && <h4 className='mx-2 item-font'>{item?.name}</h4>}
        </Box>
        <Box className="w-1/2">
          <Amenities
              beds={item.beds}
              baths={item.baths}
              cars={item.cars}
              size={item.size}
          />
        </Box>
      </Box>
      <Box className="pb-1 cursor-pointer"
        style={{
          borderBottom: `1px solid ${colors.grey[400]}`,
        }}
        onClick={ () => setOpen(!open)}>
      </Box>
      <PropertyFloorPlanImageContent item={item} open={open} />
    </Box>
  )
}

export default FloorPlanContents