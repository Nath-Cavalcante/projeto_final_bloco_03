import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div>
      <div className="container flex justify-between text-lg mx-8">
        <Link to="/home" className="text-2xl font-bold">Farmacia Nobre Vida</Link>

        <div className="flex gap-4">
          <div>
            <Link to="/categoria" className="text-2xl font-bold">Medicamentos</Link></div>
          <div>Vitaminas</div>
          <div>Suplementos</div>
        </div>
      </div>
    </div>
  );
}

export default Navbar;