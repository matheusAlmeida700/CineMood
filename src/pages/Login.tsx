import React from "react";
import Logo from '../assets/3.png'

export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[repeating-linear-gradient(45deg,#0f0f0f_0_40px,#f8f1e5_40px_80px)]">
      <div className="bg-[#f8f1e5] text-center rounded-2xl border-2 border-black p-8 w-[320px] shadow-lg">
        {/* Ícone central */}
        <div className="mx-auto mb-4 flex items-center justify-center w-12 h-12 rounded-full border-2 border-black">
          <img src={Logo} className="w-20"/>
          {/* Substitua por um SVG ou logo real */}
        </div>

        <h1 className="text-xl font-bold mb-1 text-black">
          Bem-vindo de volta!
        </h1>
        <p className="text-sm mb-6 text-black/80">
          Pronto para continuar sua jornada no mundo dos filmes?
        </p>

        <form className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="e-mail"
            className="border-2 border-black rounded-xl px-4 py-2 bg-transparent focus:outline-none focus:ring-2 focus:ring-black"
          />
          <input
            type="password"
            placeholder="senha"
            className="border-2 border-black rounded-xl px-4 py-2 bg-transparent focus:outline-none focus:ring-2 focus:ring-black"
          />
          <button
            type="submit"
            className="bg-black text-[#f8f1e5] font-bold rounded-xl py-2 mt-2 hover:bg-black/90"
          >
            PRONTO
          </button>
        </form>
      </div>
    </div>
  );
}
