import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { Link } from 'react-router-dom';

function NavScrollExample() {
  return (
    <Navbar expand="lg" className="bg-transparent">
<Navbar.Brand href="#" className="d-block d-lg-none">
    In ấn OFFSET HCM
</Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="me-auto my-2 my-lg-0"
            style={{ maxHeight: '100px' }}
            navbarScroll
          >
<Nav.Link href="/" className="me-lg-4 fs-5">Trang chủ</Nav.Link>
<Nav.Link href="product" className="mx-lg-4 fs-5">Sản phẩm</Nav.Link>

<Nav.Link href="#action1" className="mx-lg-4 fs-5">Giới thiệu</Nav.Link>

<Nav.Link href="#action1" className="mx-lg-4 fs-5">Liên hệ</Nav.Link>
<Nav.Link href="#action1" className="mx-lg-4 fs-5">Tin tức</Nav.Link>



          </Nav>
          <Form className="d-flex">
            <Form.Control
              type="search"
              placeholder="Search"
              className="me-2"
              aria-label="Search"
            />
            <Button variant="outline-dark" className='me-2'><i class="bi bi-search"></i></Button>

            <Nav.Link as={Link} to="/cart">
                        <Button variant="outline-dark" className='me-2'> <i class="bi bi-cart2"></i></Button>

             
            </Nav.Link>
          </Form>
        </Navbar.Collapse>
    </Navbar>
  );
}

export default NavScrollExample;