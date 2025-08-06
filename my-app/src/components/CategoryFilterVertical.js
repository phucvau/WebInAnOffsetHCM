import React from "react";
import { Row, Col, Button, Container } from 'react-bootstrap';
import { FaAddressCard, FaBookOpen, FaShoppingBag, FaRegCalendar } from 'react-icons/fa';

function CategoryFilterVertical() {
    return ( // ← THIẾU return ở đây
        <Container>
      <Button variant="dark mb-3 w-100">
                <div className="d-flex flex-row align-items-center gap-2 ">
                    <FaAddressCard size={40} />
                    <span className='category-text' >In ấn phẩm văn phòng</span>
                </div>
                </Button>
      <Button variant="dark mb-3 w-100">

                <div className="d-flex flex-row align-items-center gap-2">
                    <FaBookOpen size={40} />
                    <span className='category-text'>In ấn phẩm quảng cáo</span>
                </div>
                                </Button>

      <Button variant="dark mb-3 w-100">

                <div className="d-flex flex-row align-items-center gap-2">
                    <FaShoppingBag size={40}  />
                    <span className='category-text'>In ấn phẩm bao bì</span>
                </div>
                                </Button>

      <Button variant="dark mb-3 w-100">

                <div className="d-flex flex-row align-items-center gap-2 ">
                    <FaRegCalendar size={40}  />
                    <span className='category-text'>In ấn phẩm khác</span>
                </div>
                                </Button>

        </Container>
    );
}

export default CategoryFilterVertical;
