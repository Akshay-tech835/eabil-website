function FaqContent({ children, className, ...props }) {
  return (
    <div className={`faq-content ${className}`} {...props}>
      {children}
    </div>
  );
}

export default FaqContent;
