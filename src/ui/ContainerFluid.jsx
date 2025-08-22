function ContainerFluid({ children, className = "", ...props }) {
  return (
    <div className={`container-fluid ${className}`} {...props}>
      {children}
    </div>
  );
}

export default ContainerFluid;
