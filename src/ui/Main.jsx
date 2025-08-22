function Main({ children, className = "", ...props }) {
  return (
    <main className={`main ${className}`} {...props}>
      {children}
    </main>
  );
}

export default Main;
