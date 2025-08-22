function Input({
  type = "text",
  name,
  className = "",
  register,
  validation,
  errors,
  ...props
}) {
  return (
    <input
      type={type}
      name={name}
      className={`${errors?.[name] ? "is-invalid" : ""} ${className}`}
      {...(register ? register(name, validation) : {})}
      {...props}
    />
  );
}

export default Input;
