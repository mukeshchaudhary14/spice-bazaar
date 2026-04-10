import Slider from "react-slick";

export default function Banner() {
  const settings = { autoplay: true, dots: true };

  return (
    <Slider {...settings}>
      <div className="h-60 bg-orange-200 flex items-center justify-center">
        Pure Aroma
      </div>
      <div className="h-60 bg-red-200 flex items-center justify-center">
        Organic Spices
      </div>
      <div className="h-60 bg-yellow-200 flex items-center justify-center">
        Free Shipping
      </div>
    </Slider>
  );
}