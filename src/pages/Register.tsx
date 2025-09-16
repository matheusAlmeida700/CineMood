import Logo from '../assets/3.png'
import React from "react";

export default function SignUp() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[repeating-linear-gradient(45deg,#0f0f0f_0_40px,#f8f1e5_40px_80px)]">
      <div className="bg-[#0f0f0f] text-center rounded-2xl border-2 border-[#f8f1e5] p-8 w-[320px] shadow-lg">
        {/* Ícone central */}
        <div className="mx-auto mb-4 flex items-center justify-center w-12 h-12 rounded-full border-2 border-[#f8f1e5]">
          <img src={Logo} className="w-20" />
          {/* Troque pelo seu SVG/logo */}
        </div>

        <h1 className="text-xl font-bold mb-1 text-[#f8f1e5]">
          Crie a sua conta
        </h1>
        <p className="text-sm mb-6 text-[#f8f1e5]/80">
          Estamos aqui para encontrar o melhor filme para você.
          <strong> Pronto?</strong>
        </p>

        <form className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="nome"
            className="border-2 border-[#f8f1e5] rounded-xl px-4 py-2 bg-transparent text-[#f8f1e5] placeholder-[#f8f1e5]/70 focus:outline-none focus:ring-2 focus:ring-[#f8f1e5]"
          />
          <input
            type="email"
            placeholder="e-mail"
            className="border-2 border-[#f8f1e5] rounded-xl px-4 py-2 bg-transparent text-[#f8f1e5] placeholder-[#f8f1e5]/70 focus:outline-none focus:ring-2 focus:ring-[#f8f1e5]"
          />
          <input
            type="password"
            placeholder="senha"
            className="border-2 border-[#f8f1e5] rounded-xl px-4 py-2 bg-transparent text-[#f8f1e5] placeholder-[#f8f1e5]/70 focus:outline-none focus:ring-2 focus:ring-[#f8f1e5]"
          />

          <button
            type="submit"
            className="bg-[#f8f1e5] text-[#0f0f0f] font-bold rounded-xl py-2 mt-2 hover:bg-[#f8f1e5]/90"
          >
            CRIAR
          </button>
        </form>
      </div>
    </div>
  );
}
