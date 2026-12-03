// Utils

// Next

// Components

const SectionGeneral = ({ title, children, className = "" }) => {
  return (
    <>
      <section className={`${className}  page-grid py-12 lg:py-24`}>
        <div className="w-fit justify-self-center items-center flex flex-col mb-16">
          <h2>{title}</h2>
          <span className="bg-linear-(--gradient-line) h-0.5 w-40 md:w-50 lg:w-60 mt-8"></span>
        </div>
        {children}
      </section>
    </>
  );
};

export default SectionGeneral;
