import Carousel from "react-bootstrap/Carousel";
import "./MyCarousel.css";

function MyCarousel() {
  return (
    <div className="carousel-wrapper">
      <Carousel fade>
        <Carousel.Item>
          <img
            className="carousel-img"
            src="https://picsum.photos/id/1018/1200/500"
            alt="First Slide"
          />
          <Carousel.Caption>
            <h2>TRAVEL GO</h2>
            <p>HEAVEN PLACES.</p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="carousel-img"
            src="https://picsum.photos/id/1015/1200/500"
            alt="Second Slide"
          />
          <Carousel.Caption>
           
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="carousel-img"
            src="https://picsum.photos/id/1019/1200/500"
            alt="Third Slide"
          />
          <Carousel.Caption>
            <h2>Fast & Responsive</h2>
            <p>Build beautiful websites with Bootstrap.</p>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>
    </div>
  );
}

export default MyCarousel;