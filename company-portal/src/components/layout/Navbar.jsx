function Navbar() {
  return (
    <div className="bg-white shadow h-16 flex justify-between items-center px-8">

      <h2 className="text-2xl font-bold">
        Dashboard
      </h2>

      <div>

        Welcome,
        <span className="font-bold text-blue-600 ml-2">
          Admin
        </span>

      </div>

    </div>
  );
}

export default Navbar;