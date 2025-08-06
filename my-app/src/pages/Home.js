import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import Header from '../components/Header';
import Navbar from '../components/Navbar';
import Banner from '../components/Banner';
import Info from '../components/Info';
import CategoryFilter from '../components/CategoryFilter';
import Banner2 from '../components/Banner2';
import ProductList from '../components/ProductList';
import Banner3 from '../components/Banner3';
import Footer from '../components/Footer';

function Home() {
  return (  
    <>
        <Container className="my-2">
    
        <Header />
        <Navbar />
        <Banner />
      
        <Info />
        <Banner2 />
        <CategoryFilter />
        <ProductList />
        <Banner3 />
        <Footer />
        </Container>
    </>
  );
}

export default Home;
