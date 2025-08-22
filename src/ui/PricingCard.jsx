function PricingCard({ children, className = "", ...props }) {
  return (
    <div className={`pricing-tem ${className}`} {...props}>
      {children}
    </div>
  );
}

export default PricingCard;
