function PostItem({
  children,
  className = "",
  dataAos,
  dataAosDelay,
  ...props
}) {
  return (
    <div
      className={`post-item ${className}`}
      data-aos={dataAos}
      data-aos-delay={dataAosDelay}
      {...props}
    >
      {children}
    </div>
  );
}

export default PostItem;
