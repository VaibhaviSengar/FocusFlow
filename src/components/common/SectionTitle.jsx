const SectionTitle = ({ title, icon }) => {
  return (
    <div className="flex items-center gap-2 mb-5">

      <span className="text-2xl">{icon}</span>

      <h2 className="text-2xl font-bold">
        {title}
      </h2>

    </div>
  );
};

export default SectionTitle;