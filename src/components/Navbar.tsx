import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import logo from "../assets/logo.svg";
const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <header className="bg-brand text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between">
          <div className="flex items-center text-white gap-3">
            <div className="flex  items-start justify-start dark:border-gray-700">
              <img src={logo} alt="Swift Logo" className="" />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:block text-sm text-white">
              {location.pathname === "/profile" ? "" : ""}
            </div>
            <div
              onClick={() => navigate("/profile")}
              className="cursor-pointer flex items-center gap-2  px-3 py-1 rounded"
            >
              <div className="w-8 h-8 rounded-full bg-white text-brand font-semibold flex items-center justify-center text-sm">
                EH
              </div>
              <div className="hidden sm:block text-sm">Ervin Howell</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
