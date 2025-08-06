import React, { useState } from "react";
import { useParams } from "react-router-dom";
import Header from "../components/Header";
import Navbar from "../components/Navbar";
import { Col, Container, Row, Button, Form } from "react-bootstrap";
import Footer from "../components/Footer";
import ImageCarouselWithThumbnails from "../components/ImageCarouselWithThumbnails"; // Bạn đã có sẵn
import CategoryFilter from "../components/CategoryFilter";
import CategoryFilterVertical from "../components/CategoryFilterVertical";

function ProductDetail() {
    const { id } = useParams();

    // Tạm thời hardcode sản phẩm
    const productData = {
        1: {
            title: "Namecard Siêu Xịn",
            price: 100000,
            sale_price: 80000,
            description: "Namecard giấy mỹ thuật, in 2 mặt chất lượng cao.",
            body: "Namecard giấy mỹ thuật, in 2 mặt chất lượng cao.",
            images: [
                "https://inoffsethcm.com/wp-content/uploads/2019/02/cho-in-namecard-gia-re-450x450.jpg",
                "https://inoffsethcm.com/wp-content/uploads/2023/07/in-nhanh-name-card-giay-my-thuat-450x450.jpg.webp",
                "https://inoffsethcm.com/wp-content/uploads/2019/02/thiet-ke-va-in-namecard-450x450.jpg.webp",
            ],
        },
        2: {
            title: "Namecard Doanh Nhân",
            price: 120000,
            sale_price: 0,
            description: "Namecard sang trọng cho doanh nhân, in UV phủ bóng.",
            body: "Namecard giấy mỹ thuật, in 2 mặt chất lượng cao.",

            images: [
                "https://inoffsethcm.com/wp-content/uploads/2019/02/gia-in-card-visit-2-mat-450x450.jpg.webp",
                "https://inoffsethcm.com/wp-content/uploads/2019/02/dich-vu-in-namecard-danh-thiep-450x450.jpg.webp",
            ],
        },
    };

    const product = productData[id] || {};
    const [quantity, setQuantity] = useState(1);

    const handleIncrease = () => setQuantity(quantity + 1);
    const handleDecrease = () => {
        if (quantity > 1) setQuantity(quantity - 1);
    };

    return (
        <>
            <Container>
                <Header />
                <Navbar />

                <Container className="my-4">
                    <Row>
                        <Col lg={4} md={12}>
                            <ImageCarouselWithThumbnails images={product.images || []} />
                        </Col>

                        <Col lg={5} md={12} className="border-end">
                            <h2>{product.title || `Tên sản phẩm ${id}`}</h2>
                            <div className="mb-2">
                                {product.sale_price > 0 ? (
                                    <>
                                        <span className="text-muted text-decoration-line-through me-2">
                                            {product.price.toLocaleString()}₫
                                        </span>
                                        <span className="text-danger fw-bold fs-5">
                                            {product.sale_price.toLocaleString()}₫
                                        </span>
                                    </>
                                ) : (
                                    <span className="fw-bold fs-5">
                                        {product.price?.toLocaleString()}₫
                                    </span>
                                )}
                            </div>
                            <p>{product.description}</p>

                            <div className="d-flex align-items-center mb-3">
                                <span className="me-3">Số lượng:</span>
                                <Button
                                    variant="outline-secondary"
                                    size="sm"
                                    style={{ height: "40px", width: "40px" }}

                                    onClick={handleDecrease}
                                >
                                    -
                                </Button>
                                <Form.Control
                                    value={quantity}
                                    onChange={(e) => setQuantity(Number(e.target.value))}
                                    className="mx-2 text-center"
                                    style={{ width: "80px" }}
                                    type="number"
                                    min={1}
                                />
                                <Button
                                    variant="outline-secondary"
                                    size="sm"
                                    style={{ height: "40px", width: "40px" }}

                                    onClick={handleIncrease}
                                >
                                    +
                                </Button>
                            </div>

                            <Row className="my-3">
                                <Col xs={6} md={5}>
                                    <Button variant="dark"
                                    >Thêm vào giỏ hàng</Button>

                                </Col>
                                <Col xs={6} md={7}>
                                    <Button variant="dark"

                                    >Đặt in theo yêu cầu</Button>
                                </Col>
                            </Row>
                        </Col>

                        <Col lg={3} md={12} className="d-none d-lg-block">
                                    <CategoryFilterVertical/>
                        </Col>
                    </Row>
                    <Row className="my-4">
                        <Col xs={8}>
                            <p className="mt-3">{product.body}</p>

                        </Col>
                        <Col xs={4}>
                        </Col>
                    </Row>

                </Container>

                <Footer />
            </Container>
        </>
    );
}

export default ProductDetail;
