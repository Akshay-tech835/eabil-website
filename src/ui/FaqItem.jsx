function FaqItem({ children, className, ...props }) {
  return (
    <div className={`faq-item ${className}`} {...props}>
      {children}
    </div>
  );
}

export default FaqItem;
