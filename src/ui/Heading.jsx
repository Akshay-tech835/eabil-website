function Heading({ level = 1, children, className = "", dataAos, ...props }) {
  const Tag = `h${level}`;

  return (
    <Tag className={className} {...props} data-aos={dataAos}>
      {children}
    </Tag>
  );
}

export default Heading;
