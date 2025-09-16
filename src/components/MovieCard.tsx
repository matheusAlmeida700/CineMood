import React, { useState } from "react";
import iconeLogoBranca from "../assets/1.png";
import { FaPlay } from "react-icons/fa";
import { X } from "lucide-react";

export interface MovieRecommendation {
  poster_path?: string | null;
  poster?: string;
  title: string;
  rating?: string | number;
  year?: string | number;
  genres?: string[];
  runtime?: string;
  synopsis?: string;
  streaming?: string[];
}

const FALLBACK = "/fallback-poster1.png";
const FALLBACK1 = "/fallback-posterofi.png";
const IMG_BASE = (
  import.meta.env.VITE_IMG ?? "https://image.tmdb.org/t/p/w500"
).replace(/\/$/, "");

const MovieCard: React.FC<{
  movie: MovieRecommendation;
  onToggleFavorite: (title: string) => void;
  isFavorite: boolean;
}> = ({ movie, onToggleFavorite, isFavorite }) => {
  const [imgSrc, setImgSrc] = useState(
    movie.poster ||
      (movie.poster_path ? `${IMG_BASE}${movie.poster_path}` : FALLBACK)
  );
  const [open, setOpen] = useState<boolean>(false);

  const handleError = () => {
    if (imgSrc !== FALLBACK) setImgSrc(FALLBACK);
  };

  return (
    <>
      <div className="bg-gray-900 rounded-lg overflow-hidden shadow-md flex flex-col">
        <img
          src={imgSrc}
          alt={movie.title}
          className="w-full h-64 object-cover"
          onError={handleError}
          loading="lazy"
        />
        <div className="p-4 flex-1 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-semibold">
              {movie.title} ({movie.year ?? "—"})
            </h3>
            {movie.genres?.length ? (
              <p className="text-gray-400 text-sm">{movie.genres.join(", ")}</p>
            ) : null}
            <p className="text-gray-300 text-sm mt-2 line-clamp-3">
              {movie.synopsis}
            </p>
          </div>

          <div className="mt-3 flex items-center justify-between">
            <div className="text-yellow-400 font-semibold">
              {movie.rating ? `⭐ ${movie.rating}` : ""}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => onToggleFavorite(movie.title)}
                className={`px-4 py-2 text-xs rounded-full text-black font-semibold ${
                  isFavorite ? "bg-red-600" : "bg-[#fff6e2]"
                }`}
              >
                {isFavorite ? "Favorito ❤️" : "Adicionar"}
              </button>

              <button
                onClick={() => setOpen(true)}
                className="px-4 py-2 text-xs rounded-full bg-gray-800 border border-gray-700"
              >
                Saiba mais
              </button>
            </div>
          </div>
        </div>
      </div>

      {open && (
        // <div
        //   className="fixed inset-0 z-50 flex items-center justify-center p-4"
        //   onClick={() => setOpen(false)}
        // >
        //   <div className="absolute inset-0 bg-black/70" />
        //   <div
        //     className="relative max-w-3xl w-full bg-gray-900 rounded-lg overflow-hidden z-10"
        //     onClick={(e) => e.stopPropagation()}
        //   >
        //     <div className="md:flex">
        //       <img
        //         src={
        //           movie.poster ||
        //           (movie.poster_path
        //             ? `${IMG_BASE}${movie.poster_path}`
        //             : FALLBACK)
        //         }
        //         alt={movie.title}
        //         className="w-full md:w-1/3 h-80 object-cover"
        //         onError={(e) => {
        //           const el = e.currentTarget as HTMLImageElement;
        //           if (el.src !== FALLBACK) el.src = FALLBACK;
        //         }}
        //       />
        //       <div className="p-6 md:w-2/3">
        //         <div className="flex items-start justify-between">
        //           <div>
        //             <h3 className="text-2xl font-bold">{movie.title}</h3>
        //             <div className="text-gray-400 text-sm mt-1">
        //               {movie.year} • {movie.genres?.join(", ")}
        //             </div>
        //           </div>
        //           <div className="text-right">
        //             <div className="text-yellow-400 font-semibold">
        //               {movie.rating ? `⭐ ${movie.rating}` : ""}
        //             </div>
        //             <div className="text-xs text-gray-400">{movie.runtime}</div>
        //           </div>
        //         </div>

        //         <div className="mt-4 text-gray-200 text-sm">
        //           <p className="mb-3">{movie.synopsis}</p>
        //           {movie.streaming?.length ? (
        //             <p className="text-gray-300">
        //               Disponível: {movie.streaming.join(", ")}
        //             </p>
        //           ) : null}
        //         </div>

        //         <div className="mt-4 flex items-center gap-3">
        //           <button
        //             onClick={() => {
        //               onToggleFavorite(movie.title);
        //             }}
        //             className={`px-4 py-2 rounded ${
        //               isFavorite ? "bg-red-600" : "bg-blue-600"
        //             }`}
        //           >
        //             {isFavorite
        //               ? "Remover dos Favoritos"
        //               : "Adicionar aos Favoritos"}
        //           </button>
        //           <button
        //             onClick={() => setOpen(false)}
        //             className="px-4 py-2 rounded bg-gray-800 border border-gray-700"
        //           >
        //             Fechar
        //           </button>
        //         </div>
        //       </div>
        //     </div>
        //   </div>
        // </div>

        <div
          /* Mantive exatamente as classes/estrutura do seu Modal estilizado */
          className="w-5/7 fixed flex top-1/2 text-white poppins -translate-y-1/2 z-11 -translate-x-1/2 left-1/2 h-2/4"
        >
          <section className="w-2/4 h-full p-5 bg-gradient-to-r from-black via-black/100 via-70% to-transparent">
            <div className="flex items-center gap-4">
              <img className="h-6 w-6" src={iconeLogoBranca} alt="" />
              <p className="bebas">F I L M E</p>
            </div>

            {/* título dinâmico */}
            <h2 className="text-5xl uppercase mt-3">{movie.title}</h2>

            <div className="flex items-center gap-4 mt-3">
              {/* (Isso aqui não muda, sempre será 97%, NÃO MUDE) */}
              <p className="text-green-600 font-bold text-[14px]">
                97% relevante
              </p>
              {/* ano de lançamento */}
              <p className="opacity-70 font-semibold">{movie.year}</p>
              {/* genero(s) */}
              <p className="opacity-70 font-semibold">
                {movie.genres?.join(", ")}
              </p>
            </div>

            <div className="mt-10">
              {/* descrição dinâmica */}
              <p className="text-[15px] w-110">{movie.synopsis}</p>
            </div>

            <div className="mt-5 flex items-center gap-3">
              {/* Botão Assistir (mantive estilo) */}
              <button className="cursor-pointer flex bg-white text-black items-center gap-2 px-4 py-1.5 rounded-[5px] font-semibold">
                <FaPlay /> Assistir
              </button>

              {/* Botão de favorito (adicionei aqui para trazer a lógica do componente funcional;
              mantém layout dentro da mesma seção, sem alterar classes do modal pai) */}
              <button
                onClick={() => onToggleFavorite(movie.title)}
                className={`px-3 py-1.5 rounded font-semibold ${
                  isFavorite
                    ? "bg-red-600 text-white"
                    : "bg-[#fff6e2] text-black"
                }`}
                aria-pressed={isFavorite}
                title={
                  isFavorite
                    ? "Remover dos Favoritos"
                    : "Adicionar aos Favoritos"
                }
              >
                {isFavorite ? "Remover" : "Favoritar"}
              </button>
            </div>
          </section>

          {/* (Aqui fica a imagem do filme) - mantive as mesmas classes */}
          <img
            className="absolute h-full w-3/4 object-cover object-center right-0 z-[-1]"
            src={
              movie.poster ||
              (movie.poster_path
                ? `${IMG_BASE}${movie.poster_path}`
                : FALLBACK1)
            }
            alt={movie.title}
            onError={(e) => {
              const el = e.currentTarget as HTMLImageElement;
              if (el.src !== FALLBACK1) el.src = FALLBACK1;
            }}
          />

          {/* Ícone de fechar — mantém mesma classe e posição, agora com onClick */}

          <X
            onClick={() => setOpen(false)}
            className="absolute right-5 top-5 w-7 h-7 cursor-pointer"
          />
        </div>
      )}
    </>
  );
};

export default MovieCard;
