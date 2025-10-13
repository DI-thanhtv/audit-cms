function Header() {
  return (
    <header className="w-full h-[70px] bg-blue-deep px-2.5">
      <div className="flex items-center justify-between h-full">
        <div className="flex items-center gap-2.5">
          <img src="/logo.svg" alt="logo" className="w-10 h-10" />
          <h1 className="text-white text-2xl font-bold">Audit CMS</h1>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            className="bg-white text-blue-deep px-4 py-2 rounded-md"
          >
            Login
          </button>
          <button
            type="button"
            className="bg-white text-blue-deep px-4 py-2 rounded-md"
          >
            Register
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
