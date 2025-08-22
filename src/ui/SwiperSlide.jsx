function SwiperSlide({ children, className = "", ...props }) {
  return (
    <div className={`swiper-slide ${className}`} {...props}>
      {children}
    </div>
  );
}

export default SwiperSlide;
