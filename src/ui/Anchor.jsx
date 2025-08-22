function Anchor({ href = "#", children, className = "", ...props }) {
  const isExternal = href.startsWith("http");

  return (
    <a
      href={href}
      className={`anchor ${className}`.trim()}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    >
      {children}
    </a>
  );
}

export default Anchor;
