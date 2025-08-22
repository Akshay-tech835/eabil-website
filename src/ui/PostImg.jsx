function PostImg({
  children,
  className = "",

  ...props
}) {
  return (
    <div className={`post-img ${className}`} {...props}>
      {children}
    </div>
  );
}

export default PostImg;
