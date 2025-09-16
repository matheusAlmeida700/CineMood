import { Button } from "../components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Grid, List, Eye } from "lucide-react";
import { type FilterState } from "./MovieList";

interface MovieFiltersProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
}

const MovieFilters = ({ filters, onFiltersChange }: MovieFiltersProps) => {
  const handleFilterChange = (key: keyof FilterState, value: string) => {
    onFiltersChange({
      ...filters,
      [key]: value,
    });
  };

  const resetFilters = () => {
    onFiltersChange({
      rating: "all",
      decade: "all",
      genre: "all",
      service: "all",
      sortBy: "release",
    });
  };

  const hasActiveFilters =
    filters.rating !== "all" ||
    filters.decade !== "all" ||
    filters.genre !== "all" ||
    filters.service !== "all";

  return (
    <div className="bg-cinema-dark border-b border-cinema-light">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1">
            <h2 className="text-lg font-  medium text-cinema-text mr-6">
              ASSISTIDOS
            </h2>

            <Select
              value={filters.rating}
              onValueChange={(value) => handleFilterChange("rating", value)}
            >
              <SelectTrigger className="w-32 bg-transparent border-none text-cinema-text-muted hover:text-cinema-text">
                <SelectValue placeholder="NOTA" />
              </SelectTrigger>
              <SelectContent className="bg-cinema-medium border-cinema-light">
                <SelectItem value="all" className="text-cinema-text">
                  NOTA
                </SelectItem>
                <SelectItem value="5" className="text-cinema-text">
                  ★★★★★
                </SelectItem>
                <SelectItem value="4" className="text-cinema-text">
                  ★★★★
                </SelectItem>
                <SelectItem value="3" className="text-cinema-text">
                  ★★★
                </SelectItem>
                <SelectItem value="2" className="text-cinema-text">
                  ★★
                </SelectItem>
                <SelectItem value="1" className="text-cinema-text">
                  ★
                </SelectItem>
              </SelectContent>
            </Select>

            <Select
              value={filters.decade}
              onValueChange={(value) => handleFilterChange("decade", value)}
            >
              <SelectTrigger className="w-32 bg-transparent border-none text-cinema-text-muted hover:text-cinema-text">
                <SelectValue placeholder="DECADE" />
              </SelectTrigger>
              <SelectContent className="bg-cinema-medium border-cinema-light">
                <SelectItem value="all" className="text-cinema-text">
                  DÉCADA
                </SelectItem>
                <SelectItem value="2020s" className="text-cinema-text">
                  2020s
                </SelectItem>
                <SelectItem value="2010s" className="text-cinema-text">
                  2010s
                </SelectItem>
                <SelectItem value="2000s" className="text-cinema-text">
                  2000s
                </SelectItem>
                <SelectItem value="1990s" className="text-cinema-text">
                  1990s
                </SelectItem>
                <SelectItem value="1980s" className="text-cinema-text">
                  1980s
                </SelectItem>
                <SelectItem value="1970s" className="text-cinema-text">
                  1970s
                </SelectItem>
                <SelectItem value="1960s" className="text-cinema-text">
                  1960s
                </SelectItem>
                <SelectItem value="1950s" className="text-cinema-text">
                  1950s
                </SelectItem>
                <SelectItem value="1940s" className="text-cinema-text">
                  1940s
                </SelectItem>
              </SelectContent>
            </Select>

            <Select
              value={filters.genre}
              onValueChange={(value) => handleFilterChange("genre", value)}
            >
              <SelectTrigger className="w-32 bg-transparent border-none text-cinema-text-muted hover:text-cinema-text">
                <SelectValue placeholder="GENRE" />
              </SelectTrigger>
              <SelectContent className="bg-cinema-medium border-cinema-light">
                <SelectItem value="all" className="text-cinema-text">
                  GENÊRO
                </SelectItem>
                <SelectItem value="action" className="text-cinema-text">
                  Ação
                </SelectItem>
                <SelectItem value="adventure" className="text-cinema-text">
                  Aventura
                </SelectItem>
                <SelectItem value="biography" className="text-cinema-text">
                  Biografia
                </SelectItem>
                <SelectItem value="comedy" className="text-cinema-text">
                  Comédia
                </SelectItem>
                <SelectItem value="crime" className="text-cinema-text">
                  Crime
                </SelectItem>
                <SelectItem value="drama" className="text-cinema-text">
                  Drama
                </SelectItem>
                <SelectItem value="musical" className="text-cinema-text">
                  Musical
                </SelectItem>
                <SelectItem value="romance" className="text-cinema-text">
                  Romance
                </SelectItem>
                <SelectItem value="sci-fi" className="text-cinema-text">
                  Ficção Científica
                </SelectItem>
                <SelectItem value="war" className="text-cinema-text">
                  War
                </SelectItem>
              </SelectContent>
            </Select>

            <Select
              value={filters.service}
              onValueChange={(value) => handleFilterChange("service", value)}
            >
              <SelectTrigger className="w-32 bg-transparent border-none text-cinema-text-muted hover:text-cinema-text">
                <SelectValue placeholder="SERVICE" />
              </SelectTrigger>
              <SelectContent className="bg-cinema-medium border-cinema-light">
                <SelectItem value="all" className="text-cinema-text">
                  SERVIÇO
                </SelectItem>
                <SelectItem value="netflix" className="text-cinema-text">
                  Netflix
                </SelectItem>
                <SelectItem value="prime video" className="text-cinema-text">
                  Prime Video
                </SelectItem>
                <SelectItem value="disney+" className="text-cinema-text">
                  Disney+
                </SelectItem>
                <SelectItem value="hbo max" className="text-cinema-text">
                  HBO Max
                </SelectItem>
                <SelectItem value="paramount+" className="text-cinema-text">
                  Paramount+
                </SelectItem>
              </SelectContent>
            </Select>

            <div className="ml-4 text-sm text-cinema-text-muted">
              Ordenar por:
              <Select
                value={filters.sortBy}
                onValueChange={(value) => handleFilterChange("sortBy", value)}
              >
                <SelectTrigger className="w-36 bg-transparent border-none text-cinema-text-muted hover:text-cinema-text inline-flex ml-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-cinema-medium border-cinema-light">
                  <SelectItem value="release" className="text-cinema-text">
                    DATA DE LANÇAMENTO
                  </SelectItem>
                  <SelectItem value="rating" className="text-cinema-text">
                    NOTA
                  </SelectItem>
                  <SelectItem value="watched" className="text-cinema-text">
                    DATA ASSISTIDA
                  </SelectItem>
                  <SelectItem value="title" className="text-cinema-text">
                    TÍTULO
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {hasActiveFilters && (
              <Button
                variant="ghost"
                size="sm"
                onClick={resetFilters}
                className="ml-4 text-cinema-text-muted hover:text-cinema-accent text-xs"
              >
                Limpar Filtros
              </Button>
            )}
          </div>

          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              className="text-cinema-text-muted hover:text-cinema-text"
            >
              <Eye className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-cinema-text-muted hover:text-cinema-text"
            >
              <List className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-cinema-text hover:text-cinema-accent bg-cinema-light"
            >
              <Grid className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieFilters;
