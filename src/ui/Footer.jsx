function Footer({ children, className = "", ...props }) {
  return (
    <footer id="footer" className={`footer ${className}`} {...props}>
      {children}
    </footer>
  );
}

export default Footer;
