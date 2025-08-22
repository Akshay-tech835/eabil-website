function SwiperPagination({ children, className = "", ...props }) {
  return (
    <div className={`swiper-pagination ${className}`} {...props}>
      {children}
    </div>
  );
}

export default SwiperPagination;
