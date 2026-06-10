import { FaPlus } from "react-icons/fa";
import { FiSun } from "react-icons/fi";
import { BsCart4 } from "react-icons/bs";
import { Link } from "react-router-dom";

const Navbar = () => {

  return (
    <div className="navbar shadow-sm bg-gray-800">
      <div className="flex-1">
        <Link to={"/"} className="btn btn-ghost text-xl">
          <div className="flex items-center gap-2 bg-linear-to-r from-cyan-500 via-blue-500 bg-clip-text text-transparent">
            <h1>Product Store 🛒</h1>
          </div>
        </Link>
      </div>
      <div className="flex-none">
        <Link to={"/create"}>
          <button className="btn btn-square btn-ghost">
            <FaPlus size={16} />
          </button>
        </Link>
        <button className="btn btn-square btn-ghost">
          <FiSun size={20} />
        </button>
      </div>
    </div>
  )
}
export default Navbar