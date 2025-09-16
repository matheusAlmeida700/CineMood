import { useEffect, useState } from "react";
import * as Icons from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import Logo from "../assets/1.png";
import { Search, Bell } from "lucide-react";

interface NavItem {
  label: string;
  icon: string;
  path: string;
}

interface Movie {
  id: number;
  title: string;
  poster_path: string | null;
  release_date: string;
}

const API_KEY = import.meta.env.VITE_TMDB_KEY; // coloque sua chave no .env

const Header = () => {
  const [navItems, setNavItems] = useState<NavItem[]>([]);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);

  // carrega navegação dinâmica
  useEffect(() => {
    const fetchNav = async () => {
      try {
        const res = await fetch("/api/nav");
        const data: NavItem[] = await res.json();
        setNavItems(data);
      } catch (error) {
        console.error("Erro ao buscar navegação:", error);
      }
    };
    fetchNav();
  }, []);

  // busca filmes quando query muda
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const delay = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&language=pt-BR&query=${encodeURIComponent(
            query
          )}`
        );
        const data = await res.json();
        setResults(data.results || []);
      } catch (err) {
        console.error("Erro ao buscar filmes:", err);
      } finally {
        setLoading(false);
      }
    }, 500); // debounce de 0,5s

    return () => clearTimeout(delay);
  }, [query]);

  return (
    <header className="bg-cinema-dark border-b border-cinema-light">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="flex space-x-1 w-6">
              <img src={Logo} alt="logo" />
            </div>
            <span className="text-xl font-bold text-[#fff6e2]">CineMood</span>
          </div>

          {/* Navegação dinâmica */}
          <nav className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => {
              const Icon = (Icons as any)[item.icon] || Icons.Film;
              return (
                <Button
                  key={item.path}
                  variant="ghost"
                  className="text-cinema-text-muted hover:text-cinema-text"
                  onClick={() => (window.location.href = item.path)}
                >
                  <Icon className="w-4 h-4 mr-2" />
                  {item.label}
                </Button>
              );
            })}
          </nav>

          {/* Barra de busca */}
          <div className="flex items-center space-x-4">
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-cinema-text-subtle w-4 h-4" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Pesquise filmes..."
                className="pl-10 w-64 bg-cinema-medium border-cinema-light text-cinema-text placeholder:text-cinema-text-subtle"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Bell className="w-5 h-5 text-cinema-text-muted hover:text-cinema-text cursor-pointer" />
              <Avatar className="w-8 h-8">
                <AvatarImage src="/api/placeholder/32/32" />
                <AvatarFallback className="bg-cinema-medium text-cinema-text text-sm">
                  LU
                </AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>

        {/* Resultados de busca */}
        {query && (
          <div className="mt-4">
            {loading && (
              <p className="text-cinema-text-subtle">
                Carregando resultados...
              </p>
            )}
            {!loading && results.length === 0 && (
              <p className="text-cinema-text-subtle">
                Nenhum filme encontrado.
              </p>
            )}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 mt-2">
              {results.map((movie) => (
                <div
                  key={movie.id}
                  className="bg-cinema-medium rounded-lg overflow-hidden text-center"
                >
                  <img
                    src={
                      movie.poster_path
                        ? `https://image.tmdb.org/t/p/w300${movie.poster_path}`
                        : "/api/placeholder/300/450"
                    }
                    alt={movie.title}
                    className="w-full h-64 object-cover"
                  />
                  <p className="p-2 text-cinema-text text-sm font-medium">
                    {movie.title}{" "}
                    {movie.release_date &&
                      `(${movie.release_date.slice(0, 4)})`}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
