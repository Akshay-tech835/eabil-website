function Textarea({ name, register, errors, placeholder, rows = 6 }) {
  return (
    <textarea
      className={`form-control ${errors[name] ? "is-invalid" : ""}`}
      name={name}
      rows={rows}
      placeholder={placeholder}
      {...register(name, { required: `${placeholder} is required` })}
    ></textarea>
  );
}

export default Textarea;
