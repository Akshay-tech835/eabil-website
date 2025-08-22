function Swiper({ children, className = "", ...props }) {
  return (
    <div className={`swiper ${className}`} {...props}>
      {children}
    </div>
  );
}

export default Swiper;
