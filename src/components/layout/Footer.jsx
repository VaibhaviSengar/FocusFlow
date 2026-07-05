const Footer = () => {
  return (
    <footer className="bg-white border-t border-slate-200 px-8 py-5 mt-6">

      <div className="flex flex-col md:flex-row justify-between items-center gap-4">

        {/* Left */}

        <div>
          <h3 className="font-bold text-indigo-600 text-lg">
            Student Productivity Dashboard
          </h3>

          <p className="text-sm text-slate-500">
            Stay focused • Complete tasks • Achieve your goals
          </p>
        </div>

        {/* Center */}

        <div className="text-sm text-slate-500">
          © {new Date().getFullYear()} Student Productivity Dashboard
        </div>

        {/* Right */}

        <div className="text-sm text-slate-500">
          Made using React & Tailwind CSS
        </div>
        <div className="text-sm text-slate-500">
  Designed & Developed by <span className="font-semibold text-indigo-600">Vaibhavi Sengar</span>
</div>

      </div>

    </footer>
  );
};

export default Footer;