import React from 'react';
import ReactPaginate from 'react-paginate';
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import './ReactPaginateContainer.css';


const ReactPaginateContainer = ({
    handlePageClick,
    pageCount,
    colors,
}) => {
  return (
    <>
    {/* pagination */}
     <ReactPaginate
        className={`pagination flex flex-row justify-around items-center`}
        breakLabel="..."
        onPageChange={handlePageClick}
        pageRangeDisplayed={3}
        pageCount={pageCount}
        renderOnZeroPageCount={null}
        containerClassName="pagination"
        pageLinkClassName="page-num paginate-btn"
        previousLinkClassName="page-num paginate-btn"
        nextLinkClassName="page-num paginate-btn"
        activeLinkClassName="item activePage"
        previousLabel={<KeyboardArrowLeftIcon style={{ color: colors.grey[500], fontSize: 18, width: 50 }} />}
        nextLabel={<KeyboardArrowRightIcon style={{ color: colors.grey[500], fontSize: 18, width: 50 }} />}
        breakClassName={'item break-me'}
        disabledClassName={'disabled-page'}
        marginPagesDisplayed={2}
        nextClassName={"item next"}
        pageClassName={'item pagination-page'}
        previousClassName={"item previous"}
      />
    </>
  )
}

export default ReactPaginateContainer;
