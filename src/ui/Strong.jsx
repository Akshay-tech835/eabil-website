function Strong({ children, className = "", ...props }) {
  return (
    <strong className={`loading ${className}`} {...props}>
      {children}
    </strong>
  );
}

export default Strong;
