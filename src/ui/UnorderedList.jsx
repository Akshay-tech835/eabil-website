function UnorderedList({ children, className = "", ...props }) {
  return (
    <ul className={className} {...props}>
      {children}
    </ul>
  );
}

export default UnorderedList;
