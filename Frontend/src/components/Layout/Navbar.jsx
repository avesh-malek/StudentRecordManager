import Container from "./Container.jsx";

const Navbar = () => {
  return (
    <header className="border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <Container className="flex min-h-16 items-center justify-between gap-3 py-3 sm:h-16 sm:py-0">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-sm font-bold text-white shadow-sm shadow-blue-200 sm:h-10 sm:w-10">
            SR
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-slate-900 sm:text-base">
              Student Record Manager
            </p>
            <p className="hidden text-xs text-slate-500 sm:block">Frontend powered by React and Redux Toolkit</p>
          </div>
        </div>
      </Container>
    </header>
  );
};

export default Navbar;
