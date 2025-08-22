function Button({ ref, type, className, children, onClick, disabled }) {
  return (
    <button
      ref={ref}
      type={type}
      className={`btn ${className} ${className}`}
      onClick={onClick}
      disabled={disabled} // ✅ Added disabled prop
    >
      {children}
    </button>
  );
}

export default Button;
