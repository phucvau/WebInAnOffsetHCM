import React from 'react';
import { Container,Image } from 'react-bootstrap';
import Header from '../components/Header';
import Navbar from '../components/Navbar';
import CategoryFilter from '../components/CategoryFilter';
import ProductList from '../components/ProductList';
import Footer from '../components/Footer';

const Product = () => {
  return (
   <>
        <Container className="my-2">
    
        <Header />
        <Navbar />
  
  <Image className='mt-3 mb-5'
            src="https://theme.hstatic.net/1000295889/1000535132/14/slideshow_4.jpg?v=465"
            alt="Banner Image 3"  
            fluid
        />

        <CategoryFilter />
        <ProductList />
        <Footer />
        </Container>
    </>
    );
};

export default Product;
