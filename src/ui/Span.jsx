function Span({
  children,
  className = "",
  purecounterStart = "",
  purecounterEnd = "",
  purecounterDuration = "",
  ...props
}) {
  return (
    <span
      className={className}
      data-purecounter-start={purecounterStart}
      data-purecounter-end={purecounterEnd}
      data-purecounter-duration={purecounterDuration}
      {...props}
    >
      {children}
    </span>
  );
}

export default Span;
