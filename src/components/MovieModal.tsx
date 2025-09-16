// MovieModalStyled.tsx
import { useEffect, useRef } from "react";
import iconeLogoBranca from "../assets/1.png";
import { FaPlay } from "react-icons/fa";
import { X } from "lucide-react";
import type { MovieRecommendation } from "./MovieCard";

interface Props {
  movie: MovieRecommendation;
  onClose: () => void;
  onToggleFavorite: (title: string) => void;
  isFavorite: boolean;
}

const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p/w500";
const FALLBACK = "/fallback-posterofi.png";

export default function MovieModal({
  movie,
  onClose,
  onToggleFavorite,
  isFavorite,
}: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    const onMouseDown = (e: MouseEvent) => {
      // Se o clique NÃO estiver dentro do modal, fecha
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        onClose();
      }
    };

    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onMouseDown);

    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onMouseDown);
    };
  }, [onClose]);

  const imgSrc =
    movie.poster ||
    (movie.poster_path ? TMDB_IMAGE_BASE + movie.poster_path : FALLBACK);

  return (
    <div
      /* Mantive exatamente as classes/estrutura do seu Modal estilizado */
      ref={containerRef}
      className="w-5/7 absolute flex top-1/2 text-white poppins -translate-y-1/2 z-11 -translate-x-1/2 left-1/2 h-2/4"
    >
      <section className="w-2/4 h-full p-5 bg-gradient-to-r from-black via-black/100 via-70% to-transparent">
        <div className="flex items-center gap-4">
          <img className="h-6 w-6" src={iconeLogoBranca} alt="" />
          <p className="bebas">F I L M E</p>
        </div>

        {/* título dinâmico */}
        <h2 className="text-5xl mt-3">{movie.title}</h2>

        <div className="flex items-center gap-4 mt-3">
          {/* (Isso aqui não muda, sempre será 97%, NÃO MUDE) */}
          <p className="text-green-600 font-bold text-[14px]">97% relevante</p>
          {/* ano de lançamento */}
          <p className="opacity-70 font-semibold">{movie.year}</p>
          {/* genero(s) */}
          <p className="opacity-70 font-semibold">{movie.genres?.join(", ")}</p>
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
              isFavorite ? "bg-red-600 text-white" : "bg-[#fff6e2] text-black"
            }`}
            aria-pressed={isFavorite}
            title={
              isFavorite ? "Remover dos Favoritos" : "Adicionar aos Favoritos"
            }
          >
            {isFavorite ? "Remover" : "Favoritar"}
          </button>
        </div>
      </section>

      {/* (Aqui fica a imagem do filme) - mantive as mesmas classes */}
      <img
        className="absolute h-full w-3/4 object-cover object-center right-0 z-[-1]"
        src={imgSrc}
        alt={movie.title}
        onError={(e) => {
          const el = e.currentTarget as HTMLImageElement;
          if (el.src !== FALLBACK) el.src = FALLBACK;
        }}
      />

      {/* Ícone de fechar — mantém mesma classe e posição, agora com onClick */}
      <X
        className="absolute right-5 top-5 w-7 h-7 cursor-pointer"
        onClick={onClose}
      />
    </div>
  );
}
