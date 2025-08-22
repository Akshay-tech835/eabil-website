function FooterNewsletter({ children, className = "", ...props }) {
  return (
    <div className={`footer-newsletter ${className}`} {...props}>
      {children}
    </div>
  );
}

export default FooterNewsletter;
