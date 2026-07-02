const HomeSectionHeading = ({ title, className = "" }) => {
  return (
    <div className={`text-center ${className}`}>
      <h1 className="md:text-[2.5rem] text-2xl font-bold text-center mb-8 font-display">
        {title}
      </h1>
    </div>
  );
};

export default HomeSectionHeading;
