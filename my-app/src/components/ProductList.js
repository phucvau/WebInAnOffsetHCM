import React, { useState } from "react";
import { Container, Row, Col, Card, Pagination } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const productsData = Array.from({ length: 30 }).map((_, index) => ({
  id: index + 1,
  name: `Sản phẩm ${index + 1}`,
  price: `${(Math.random() * 100 + 50).toFixed(2)}₫`,
  img: "https://inoffsethcm.com/wp-content/uploads/2023/07/mau-namecard-dep-600x400.jpg.webp",
}));

function ProductList() {
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 12;
  const navigate = useNavigate();

  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = productsData.slice(indexOfFirstProduct, indexOfLastProduct);

  const totalPages = Math.ceil(productsData.length / productsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const handleCardClick = (id) => {
    navigate(`/product/${id}`);
  };

  return (
    <Container className="my-5">
      <Row>
        {currentProducts.map((product) => (
          <Col key={product.id} xs={6} sm={6} md={4} lg={3} className="mb-4">
            <Card className="h-100 cursor-pointer" onClick={() => handleCardClick(product.id)} style={{ cursor: "pointer" }}>
              <Card.Img variant="top" src={product.img} />
              <Card.Body className="text-center">
                <Card.Title>{product.name}</Card.Title>
                <Card.Text className="text-warning fw-bold">{product.price}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <div className="d-flex justify-content-center">
        <Pagination>
          {[...Array(totalPages).keys()].map((pageNum) => (
            <Pagination.Item
              key={pageNum + 1}
              active={pageNum + 1 === currentPage}
              onClick={() => handlePageChange(pageNum + 1)}
            >
              {pageNum + 1}
            </Pagination.Item>
          ))}
        </Pagination>
      </div>
    </Container>
  );
}

export default ProductList;
