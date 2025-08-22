function TeamMember({ children, className = "", ...props }) {
  return (
    <div className={`team-member ${className}`} {...props}>
      {children}
    </div>
  );
}

export default TeamMember;
