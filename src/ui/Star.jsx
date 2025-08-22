function Star({ children, className = "", ...props }) {
  return (
    <div className={`stars ${className}`} {...props}>
      {children}
    </div>
  );
}

export default Star;
