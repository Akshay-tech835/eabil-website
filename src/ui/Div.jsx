function Div({ children, className = "", dataAos, dataAosDelay, ...props }) {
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

export default Div;
