function Loading({ children, className = "", ...props }) {
  return (
    <div className={`loading ${className}`} {...props}>
      {children}
    </div>
  );
}

export default Loading;
