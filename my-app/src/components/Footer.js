import React from 'react';
import { Container, Col, Row } from 'react-bootstrap';
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from 'react-icons/fa'; 

const Footer = () => {
  return (
    
    <Container className=" text-black mt-5">
      <Row>
      <Col md={4} xs={12}>
       <h3 className="mb-3">Thời Gian Làm Việc</h3>
          <p>Thứ 2 - Thứ 6: 8:00 AM - 6:00 PM</p>
          <p>Thứ 7: 9:00 AM - 4:00 PM</p>
          <p>Chủ Nhật: Đóng cửa</p>
      </Col>
      <Col md={4} xs={12}>
      <h3 className="mb-3">Liên Hệ Với Chúng Tôi</h3>
          <p><FaEnvelope style={{ marginRight: '10px' }} /> Email: support@yourcompany.com</p>
          <p><FaPhoneAlt style={{ marginRight: '10px' }} /> Điện thoại: +84 123 456 789</p>
          <p><FaMapMarkerAlt style={{ marginRight: '10px' }} /> Địa chỉ: 123 Đường ABC, Thành phố XYZ</p>
        </Col>
      <Col md={4} xs={12}>
       <h3 className="mb-3">Chính Sách và Điều Khoản</h3>
          <p><a href="/privacy-policy">Chính sách bảo mật</a></p>
          <p><a href="/terms-and-conditions">Điều khoản sử dụng</a></p>
          <p><a href="/return-policy">Chính sách đổi trả</a></p>
        </Col>
        </Row>
    </Container>
       

        

       

  );
};

export default Footer;
