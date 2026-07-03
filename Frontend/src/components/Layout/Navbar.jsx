import Container from "./Container.jsx";

const Navbar = () => {
  return (
    <header className="border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-sm font-bold text-white shadow-sm shadow-blue-200">
            SR
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-900">Student Record Manager</p>
            <p className="text-xs text-slate-500">Frontend powered by React and Redux Toolkit</p>
          </div>
        </div>
      </Container>
    </header>
  );
};

export default Navbar;
