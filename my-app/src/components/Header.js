import React from 'react';
import logo from '../assets/logo.webp';
import { Col, Container, Row } from 'react-bootstrap';
import Image from 'react-bootstrap/Image';
import './Header.css';

const Header = () => {
  return (
    <Container>
      <Row className="align-items-center text-center">
        {/* Cột 1 - Điện thoại */}
        <Col lg={4} className="d-none d-lg-block text-start">
<i class="bi bi-telephone-fill"></i>
            <span className="phone-number">+84 123 456 789</span>
        </Col>

        {/* Cột 2 - Logo */}
        <Col xs={12} md={4} className="text-center">
<Image src={logo} alt="Logo" className="logo" fluid />
        </Col>

        {/* Cột 3 - Địa chỉ */}
        <Col lg={4} className="d-none d-lg-block text-end">
<i class="bi bi-geo-alt-fill"></i>
            <span className="address">123 Đường ABC, Thành phố XYZ</span>
        </Col>
      </Row>
    </Container>
  );
};

export default Header;
