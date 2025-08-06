import { Col, Container, Row, Button } from "react-bootstrap";
import Image from "react-bootstrap/Image";
import { FaStar } from "react-icons/fa"; // icon mẫu

function Info() {
    return (
        <Container className="my-5">

            {/* Part 1 */}
            <Row className="align-items-center">
                {/* Cột 1 - Hình ảnh */}
                <Col md={6}>
                    <Image
                        src="https://inoffsethcm.com/wp-content/uploads/2019/02/in-ho-so-nang-luc-profile-cong-ty-600x400.webp"
                        alt="Ảnh"
                        fluid
                        rounded
                    />
                </Col>
                {/* Cột 2 - Nội dung */}
                <Col md={6} className="mt-3 mt-md-0">
                    <h4 className="mb-1 fs-1">Tiêu đề</h4>
                    <div className="d-flex align-items-center gap-2 my-2">
                        <FaStar color="gold" />
                        <FaStar color="gold" />
                        <FaStar color="gold" />
                    </div>
                    <p className="my-3 description">
                        The perfect place to enjoy the life & delicious food with your
                        friends! Our family has been in the restaurant business for a very
                        long time. Nowadays we can proudly boast our reputation for a
                        well known restaurant in our area. We are famous for the fabulous
                        authentic cuisine, professional chef and dedicated staff….          </p>
                    <Row>
                        <Col className="text-center">
                            <div>
                                <div style={{ fontSize: '24px' }}>🌟</div>
                                <div>Dịch vụ tốt</div>
                            </div>
                        </Col>
                        <Col className="text-center">
                            <div style={{ fontSize: '24px' }}>👨‍🍳 </div>
                            <div>Tư vấn chuyên nghiệp</div>

                        </Col>
                        <Col className="text-center">
                            <div style={{ fontSize: '24px' }}>🏆</div>
                            <div>Uy tín lâu năm</div>
                        </Col>
                    </Row>
                </Col>
            </Row>


            {/* Part 2 */}
            <Row className="my-5 gx-5 d-none d-md-flex">
                {/* Cột 1 */}
                <Col className="text-center text-lg-start">
                    <span style={{ color: "black", fontWeight: "bold" }}>Giá chỉ từ: </span>
                    <span style={{ color: "gold", fontWeight: "bold", fontSize: "30px" }}>199.000đ</span>
                    <h5 className="my-2 fs-1">Tên sản phẩm</h5>
                    <p>The perfect place to enjoy the life & delicious food with your friends! Our family has been in the restaurant business for a very long time. Nowadays we can proudly boast our reputation for a well known restaurant in our area. We are famous for the fabulous authentic cuisine, professional chef and dedicated staff…..</p>
                    <Button variant="outline-warning" className="mb-3">
                        Đặt hàng
                    </Button>
                    <img
                        src="https://inoffsethcm.com/wp-content/uploads/2019/02/in-ho-so-nang-luc-profile-cong-ty-600x400.webp"
                        alt="Sản phẩm"
                        className="img-fluid rounded"
                    />
                </Col>

                {/* Cột 2 */}
                <Col className="text-center text-lg-start">
                    <img
                        src="https://inoffsethcm.com/wp-content/uploads/2019/02/in-ho-so-nang-luc-profile-cong-ty-600x400.webp"
                        alt="Sản phẩm"
                        className="img-fluid rounded"
                    />
                    <span style={{ color: "black", fontWeight: "bold" }}>Giá chỉ từ: </span>
                    <span style={{ color: "gold", fontWeight: "bold", fontSize: "30px" }}>199.000đ</span>
                    <h5 className="my-2 fs-1">Tên sản phẩm</h5>
                    <p>The perfect place to enjoy the life & delicious food with your friends! Our family has been in the restaurant business for a very long time. Nowadays we can proudly boast our reputation for a well known restaurant in our area. We are famous for the fabulous authentic cuisine, professional chef and dedicated staff….</p>
                    <Button variant="outline-warning" className="mb-3">
                        Đặt hàng
                    </Button>

                </Col>

                {/* Cột 3 */}
                <Col className="text-center text-lg-start">
                    <span style={{ color: "black", fontWeight: "bold" }}>Giá chỉ từ: </span>
                    <span style={{ color: "gold", fontWeight: "bold", fontSize: "30px" }}>199.000đ</span>
                    <h5 className="my-2 fs-1">Tên sản phẩm</h5>
                    <p>The perfect place to enjoy the life & delicious food with your friends! Our family has been in the restaurant business for a very long time. Nowadays we can proudly boast our reputation for a well known restaurant in our area. We are famous for the fabulous authentic cuisine, professional chef and dedicated staff…..</p>
                    <Button variant="outline-warning" className="mb-3">
                        Đặt hàng
                    </Button>
                    <img
                        src="https://inoffsethcm.com/wp-content/uploads/2019/02/in-ho-so-nang-luc-profile-cong-ty-600x400.webp"
                        alt="Sản phẩm"
                        className="img-fluid rounded"
                    />
                </Col>
            </Row>
        </Container>
    );
}

export default Info;
