import React from 'react';
import Col from 'react-bootstrap/Col';
import { GoCheckCircle } from "react-icons/go";


const FeatureItem = ({feature}) => {
  return (
    <Col 
        xs={12} 
        sm={12} 
        md={6} 
        lg={4}
        className='flex flex-row items-center'
        >
        <GoCheckCircle />
        <span className='mx-2'>
            {feature}
        </span>
    </Col>
  )
}

export default FeatureItem