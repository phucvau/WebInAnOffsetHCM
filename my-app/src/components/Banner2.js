import React from 'react';
import { Container, Row, Col, Image } from 'react-bootstrap';

function Banner2() {
  return (
    <Container className="my-5">
      <Row>
        {/* Col 1 */}
        <Col xs={4} md={3}>
          <Image
            src="https://ld-wp73.template-help.com/woocommerce/prod_24562/v6/wp-content/uploads/2019/06/Rectangle-6-1.png"
            alt="Ảnh 1"
            fluid
            rounded
          />
        </Col>

        {/* Col 2 */}
        <Col xs={4} md={6} className='d-none d-md-block'> 
          <Image
            src="https://ld-wp73.template-help.com/woocommerce/prod_24562/v6/wp-content/uploads/2019/06/Rectangle-5-1.png"
            alt="Ảnh 2"
            fluid
            rounded
          />
        </Col>

        {/* Col 2 - chỉ hiển thị khi màn nhỏ */}
        <Col xs={4} md={6} className='d-block d-sm-none'>
          <Image
            src="https://ld-wp73.template-help.com/woocommerce/prod_24562/v6/wp-content/uploads/2019/06/Rectangle-6-1.png"
            alt="Ảnh 2.2"
            fluid
            rounded
          />
        </Col>

        {/* Col 3 */}
        <Col xs={4} md={3}>
          <Image
            src="https://ld-wp73.template-help.com/woocommerce/prod_24562/v6/wp-content/uploads/2019/06/Rectangle-7.png"
            alt="Ảnh 3"
            fluid
            rounded
          />
        </Col>
      </Row>
    </Container>
  );
}

export default Banner2;
