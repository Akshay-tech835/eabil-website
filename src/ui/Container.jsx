function Container({
  children,
  className = "",
  dataAos,
  dataAosDelay,
  ...props
}) {
  return (
    <div
      className={`container ${className}`}
      data-aos={dataAos}
      data-aos-delay={dataAosDelay}
      {...props}
    >
      {children}
    </div>
  );
}

export default Container;
