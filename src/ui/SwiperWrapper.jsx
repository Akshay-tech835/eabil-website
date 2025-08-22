function SwiperWrapper({ children, className = "", ...props }) {
  return (
    <div className={`swiper-wrapper ${className}`} {...props}>
      {children}
    </div>
  );
}

export default SwiperWrapper;
