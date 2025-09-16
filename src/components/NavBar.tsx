import React, { useState } from "react";
import { Orbit, PanelLeft, SquarePen, Search } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/3.png";

function NavBar() {
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  const widthClass = collapsed ? "w-16" : "w-full md:w-1/6";
  const contentJustify = collapsed ? "items-center" : "items-start";
  const buttonJustify = collapsed ? "justify-center" : "md:justify-start";

  return (
    <section
      className={`fixed top-0 left-0 z-10 md:relative poppins text-white ${widthClass} bg-[#272727] p-4 transition-all duration-200 ease-in-out flex md:flex-col ${contentJustify} z-50`}
    >
      {/* header */}
      <header className="flex w-full justify-between items-center">
        {/* REMOVED Orbit quando colapsado */}
        {!collapsed && (
          <button
            className="flex items-center gap-2 group p-1 rounded hover:bg-gray-700 transition-colors"
            title="Espaço / Marca"
            aria-label="App logo"
            onClick={() => navigate("/assistidos")}
          >
            {/* <Orbit className="w-5 h-5" /> */}
            <img className="w-5 h-5" src={logo} alt="" />
          </button>
        )}

        {/* botão que comprime/expande */}
        <button
          onClick={() => setCollapsed((s) => !s)}
          className="p-1 rounded hover:bg-gray-700 transition-colors"
          aria-expanded={!collapsed}
          aria-label={
            collapsed ? "Expandir barra lateral" : "Comprimir barra lateral"
          }
          title={collapsed ? "Expandir" : "Comprimir"}
        >
          <PanelLeft className="w-5 h-5" />
        </button>
      </header>

      {/* nav */}
      <nav
        className={`text-[14px] flex md:flex-col flex-row md:gap-4 gap-2 mt-6 w-full ${buttonJustify}`}
      >
        <button
          className={`flex items-center gap-2 rounded-md hover:bg-gray-700 hover:opacity-95 transition-colors w-full ${
            collapsed ? "px-0 py-0 h-7 w-7" : "px-3 py-2"
          } ${buttonJustify}`}
          title="Novo chat"
          aria-label="Novo chat"
        >
          <SquarePen className="w-5 h-5" />
          <span className={`${collapsed ? "hidden" : "inline-block"}`}>
            Novo chat
          </span>
        </button>

        <button
          className={`flex items-center gap-2 rounded-md hover:bg-gray-700 hover:opacity-95 transition-colors w-full ${
            collapsed ? "px-0 py-0 h-7 w-7" : "px-3 py-2"
          } ${buttonJustify}`}
          title="Buscar em chats"
          aria-label="Buscar em chats"
        >
          <Search className="w-5 h-5" />
          <span className={`${collapsed ? "hidden" : "inline-block"}`}>
            Buscar em chats
          </span>
        </button>
      </nav>

      {/* lista de chats / seção */}
      <div className="w-full mt-6">
        <p
          className={`text-[14px] mt-4 mb-2 opacity-80 pl-1 ${
            collapsed ? "hidden" : "block"
          }`}
        >
          Chats
        </p>

        <div
          className={`group hover:bg-gray-600 hover:opacity-95 cursor-pointer px-3 py-2 rounded-[5px] transition-colors w-full flex ${buttonJustify}`}
          title="Abrir chat 'Interestelar e Opeinha...'"
        >
          <p className={`${collapsed ? "hidden" : "truncate"}`}>
            Interestelar e Opeinha...
          </p>
        </div>
      </div>

      {/* footer */}
      <footer
        className="absolute bottom-0 left-0 w-full border-t-2 border-gray-700 bg-gray-900 px-2 py-2 flex items-center gap-3 transition-all duration-200"
        role="contentinfo"
      >
        <Link to="/login">
          <img
            className={`rounded-full transition-all ${
              collapsed ? "w-8 h-8 mx-auto" : "w-7 h-7"
            }`}
            src="https://s3.wasabisys.com/instax/74/instax/2023/03/fotos-fofas-para-perfil-1678633942-scaled.jpeg"
            alt="Avatar"
            title="Gabriel Lowis"
          />
        </Link>
        <div className={`${collapsed ? "hidden" : "flex flex-col"}`}>
          <p className="text-sm">Renata Días</p>
          <p className="text-[11px] opacity-90">Grátis</p>
        </div>
      </footer>
    </section>
  );
}

export default NavBar;
