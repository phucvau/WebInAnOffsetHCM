// components/ImageCarouselWithThumbnails.js
import React, { useState } from "react";
import { Carousel, Image, Row, Col } from "react-bootstrap";

function ImageCarouselWithThumbnails({ images }) {
  const [index, setIndex] = useState(0);

  const handleSelect = (selectedIndex) => {
    setIndex(selectedIndex);
  };

  return (
    <div>
      <Carousel activeIndex={index} onSelect={handleSelect}>
        {images.map((img, i) => (
          <Carousel.Item key={i}>
            <img
              className="d-block w-100"
              src={img}
              alt={`Slide ${i}`}
              style={{ height: "400px", objectFit: "cover" }}
            />
          </Carousel.Item>
        ))}
      </Carousel>

      <Row className="mt-3 ">
        {images.map((img, i) => (
          <Col xs={3} sm={2} md={2} key={i} className="px-1">
            <Image
              src={img}
              thumbnail
              onClick={() => setIndex(i)}
              style={{
                border: index === i ? "2px solid #f0ad4e" : "2px solid transparent",
                cursor: "pointer",
              }}
            />
          </Col>
        ))}
      </Row>
    </div>
  );
}

export default ImageCarouselWithThumbnails;
