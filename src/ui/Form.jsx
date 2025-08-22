function Form({
  children,
  onSubmit,
  className = "",
  dataAos,
  dataAosDelay,
  ...props
}) {
  return (
    <form
      onSubmit={onSubmit}
      className={className}
      data-aos={dataAos}
      data-aos-delay={dataAosDelay}
      {...props}
    >
      {children}
    </form>
  );
}

export default Form;
