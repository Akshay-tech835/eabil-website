function Navbar({ className = "", children, ...props }) {
  return (
    <nav id="navmenu" className={`navmenu ${className}`} {...props}>
      {children}
    </nav>
  );
}

export default Navbar;
