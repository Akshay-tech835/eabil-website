function FaqContainer({ children, className, ...props }) {
  return (
    <div className={`faq-container ${className}`} {...props}>
      {children}
    </div>
  );
}

export default FaqContainer;
