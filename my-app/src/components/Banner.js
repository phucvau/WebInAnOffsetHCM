import React from 'react';
import Carousel from 'react-bootstrap/Carousel';
import { Container, Image } from 'react-bootstrap';

function Banner() {
  return (
<Carousel className="my-3">
      <Carousel.Item>
        <Image
          className="d-block w-100"
          src="https://theme.hstatic.net/1000295889/1000535132/14/slideshow_1.jpg?v=465"
          alt="First slide"
        />
      </Carousel.Item>

      <Carousel.Item>
        <Image
          className="d-block w-100"
          src="https://theme.hstatic.net/1000295889/1000535132/14/slideshow_2.jpg?v=465"
          alt="Second slide"
        />

      </Carousel.Item>

      <Carousel.Item>
        <Image
          className="d-block w-100"
          src="https://theme.hstatic.net/1000295889/1000535132/14/slideshow_3.jpg?v=465"
          alt="Third slide"
        />

      </Carousel.Item>
    </Carousel>
  );
}

export default Banner;
