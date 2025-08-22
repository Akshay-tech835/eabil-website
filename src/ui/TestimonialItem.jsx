function TestimonialItem({ children, className = "", ...props }) {
  return (
    <div className={`testimonial-item ${className}`} {...props}>
      {children}
    </div>
  );
}

export default TestimonialItem;
