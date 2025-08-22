function Header({ children, className = "", ...props }) {
  return (
    <header id="header" className={`header ${className}`} {...props}>
      {children}
    </header>
  );
}

export default Header;
