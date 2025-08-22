function Column({ children, dataAos, dataAosDelay, className = "", ...props }) {
  return (
    <div
      className={className}
      data-aos={dataAos}
      data-aos-delay={dataAosDelay}
      {...props}
    >
      {children}
    </div>
  );
}

export default Column;
