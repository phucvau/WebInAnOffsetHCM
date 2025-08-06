import React from 'react';
import { Row, Col, Button } from 'react-bootstrap';
import { FaAddressCard, FaBookOpen, FaShoppingBag, FaRegCalendar } from 'react-icons/fa';
import './CategoryFilter.css'; 

function CategoryFilter() {
    return (
        <Row className="text-center">
                <Button variant="outline-warning w-25 border-0" >

            <Col>

                    <div className="d-flex flex-column align-items-center">
                        <FaAddressCard size={40} className="mb-2" />
                        <span className='category-text'>In ấn phẩm văn phòng</span>
                    </div>
            </Col>
                            </Button>

            <Button variant="outline-warning w-25 border-0" >

                <Col>
                    <div className="d-flex flex-column align-items-center">
                        <FaBookOpen size={40} className="mb-2" />
                        <span className='category-text'>In ấn phẩm quảng cáo</span>
                    </div>
                </Col>
            </Button>
                <Button variant="outline-warning w-25 border-0" >

            <Col>

                    <div className="d-flex flex-column align-items-center">
                        <FaShoppingBag size={40} className="mb-2" />
                        <span className='category-text'>In ấn phẩm bao bì</span>
                    </div>

            </Col>
                            </Button>
                <Button variant="outline-warning w-25 border-0" >

            <Col>

                    <div className="d-flex flex-column align-items-center">
                        <FaRegCalendar size={40} className="mb-2 " />
                        <span className='category-text'>In ấn phẩm khác</span>
                    </div>

            </Col>
                </Button>

        </Row>
    );
}

export default CategoryFilter;
