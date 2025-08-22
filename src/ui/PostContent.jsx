function PostContent({
  children,
  className = "",

  ...props
}) {
  return (
    <div className={`post-content ${className}`} {...props}>
      {children}
    </div>
  );
}

export default PostContent;
