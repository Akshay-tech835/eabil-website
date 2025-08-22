function Paragraph({
  children,
  className = "",
  dataAos,
  dataAosDelay,
  ...props
}) {
  return (
    <p
      className={className}
      {...props}
      data-aos={dataAos}
      data-aos-delay={dataAosDelay}
    >
      {children}
    </p>
  );
}

export default Paragraph;
