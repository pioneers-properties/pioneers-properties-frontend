import { ListingCardSpinner } from "../listing-card-spinner/ListingCardSpinner";
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';


export const SpinnerContainer = () => {
  return (
    <Row className="flex justify-center items-center overflow-hidden">
      {Array.from({ length: 4 }).map((_, index) => (
        <Col
          className='mt-2'
          key={index}
          xs={10}
          sm={6}
          md={6}
          lg={4}
        >
          <ListingCardSpinner />
        </Col>
      ))}
    </Row>
  );
}