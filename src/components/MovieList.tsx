import { useMemo } from "react";
import MovieCardCard from "./MovieCardCard";
import fightClubPoster from "../assets/20122166.webp";
import darkKnightPoster from "../assets/dark-knight-poster.jpg";
import pulpFictionPoster from "../assets/images.jpg";
import shawshankPoster from "../assets/shawshank-poster.jpg";

export interface Movie {
  id: number;
  title: string;
  year: number;
  poster: string;
  rating?: number;
  watchedDate: string;
  watchedTimestamp: number;
  genres: string[];
  services: string[];
}

export interface FilterState {
  rating: string;
  decade: string;
  genre: string;
  service: string;
  sortBy: string;
}

interface MovieListProps {
  filters: FilterState;
}

const MovieList = ({ filters }: MovieListProps) => {
  // Extended mock data for movies with all filter properties
  const allMovies: Movie[] = [
    {
      id: 1,
      title: "Fight Club",
      year: 1999,
      poster: fightClubPoster,
      rating: 5,
      watchedDate: "Jan 15",
      watchedTimestamp: new Date("2024-01-15").getTime(),
      genres: ["Drama", "Thriller"],
      services: ["Netflix", "Prime Video"],
    },
    {
      id: 2,
      title: "The Dark Knight",
      year: 2008,
      poster: darkKnightPoster,
      rating: 5,
      watchedDate: "Jan 12",
      watchedTimestamp: new Date("2024-01-12").getTime(),
      genres: ["Action", "Crime", "Drama"],
      services: ["HBO Max", "Prime Video"],
    },
    {
      id: 3,
      title: "Pulp Fiction",
      year: 1994,
      poster: pulpFictionPoster,
      rating: 4,
      watchedDate: "Jan 10",
      watchedTimestamp: new Date("2024-01-10").getTime(),
      genres: ["Crime", "Drama"],
      services: ["Netflix", "Paramount+"],
    },
    {
      id: 4,
      title: "The Shawshank Redemption",
      year: 1994,
      poster: shawshankPoster,
      rating: 5,
      watchedDate: "Jan 08",
      watchedTimestamp: new Date("2024-01-08").getTime(),
      genres: ["Drama"],
      services: ["Netflix", "HBO Max"],
    },
    {
      id: 5,
      title: "Goodfellas",
      year: 1990,
      poster: "/api/placeholder/300/450",
      rating: 4,
      watchedDate: "Jan 05",
      watchedTimestamp: new Date("2024-01-05").getTime(),
      genres: ["Crime", "Drama"],
      services: ["Prime Video", "Netflix"],
    },
    {
      id: 6,
      title: "The Godfather",
      year: 1972,
      poster: "/api/placeholder/300/450",
      rating: 5,
      watchedDate: "Jan 03",
      watchedTimestamp: new Date("2024-01-03").getTime(),
      genres: ["Crime", "Drama"],
      services: ["Paramount+", "Prime Video"],
    },
    {
      id: 7,
      title: "Taxi Driver",
      year: 1976,
      poster: "/api/placeholder/300/450",
      rating: 4,
      watchedDate: "Dec 28",
      watchedTimestamp: new Date("2023-12-28").getTime(),
      genres: ["Crime", "Drama", "Thriller"],
      services: ["Netflix", "HBO Max"],
    },
    {
      id: 8,
      title: "Apocalypse Now",
      year: 1979,
      poster: "/api/placeholder/300/450",
      rating: 4,
      watchedDate: "Dec 25",
      watchedTimestamp: new Date("2023-12-25").getTime(),
      genres: ["Drama", "War"],
      services: ["Prime Video", "Paramount+"],
    },
    {
      id: 9,
      title: "Parasite",
      year: 2019,
      poster: "/api/placeholder/300/450",
      rating: 5,
      watchedDate: "Dec 22",
      watchedTimestamp: new Date("2023-12-22").getTime(),
      genres: ["Thriller", "Drama", "Comedy"],
      services: ["HBO Max", "Prime Video"],
    },
    {
      id: 10,
      title: "Mad Max: Fury Road",
      year: 2015,
      poster: "/api/placeholder/300/450",
      rating: 4,
      watchedDate: "Dec 20",
      watchedTimestamp: new Date("2023-12-20").getTime(),
      genres: ["Action", "Adventure"],
      services: ["Netflix", "HBO Max"],
    },
    {
      id: 11,
      title: "Blade Runner 2049",
      year: 2017,
      poster: "/api/placeholder/300/450",
      rating: 4,
      watchedDate: "Dec 18",
      watchedTimestamp: new Date("2023-12-18").getTime(),
      genres: ["Sci-Fi", "Drama", "Thriller"],
      services: ["Prime Video", "Netflix"],
    },
    {
      id: 12,
      title: "Her",
      year: 2013,
      poster: "/api/placeholder/300/450",
      rating: 4,
      watchedDate: "Dec 15",
      watchedTimestamp: new Date("2023-12-15").getTime(),
      genres: ["Drama", "Romance", "Sci-Fi"],
      services: ["Netflix", "HBO Max"],
    },
    {
      id: 13,
      title: "Inception",
      year: 2010,
      poster: "/api/placeholder/300/450",
      rating: 5,
      watchedDate: "Dec 12",
      watchedTimestamp: new Date("2023-12-12").getTime(),
      genres: ["Action", "Sci-Fi", "Thriller"],
      services: ["Prime Video", "HBO Max"],
    },
    {
      id: 14,
      title: "The Matrix",
      year: 1999,
      poster: "/api/placeholder/300/450",
      rating: 5,
      watchedDate: "Dec 10",
      watchedTimestamp: new Date("2023-12-10").getTime(),
      genres: ["Action", "Sci-Fi"],
      services: ["HBO Max", "Netflix"],
    },
    {
      id: 15,
      title: "Joker",
      year: 2019,
      poster: "/api/placeholder/300/450",
      rating: 3,
      watchedDate: "Dec 08",
      watchedTimestamp: new Date("2023-12-08").getTime(),
      genres: ["Crime", "Drama", "Thriller"],
      services: ["HBO Max", "Prime Video"],
    },
    {
      id: 16,
      title: "La La Land",
      year: 2016,
      poster: "/api/placeholder/300/450",
      rating: 3,
      watchedDate: "Dec 05",
      watchedTimestamp: new Date("2023-12-05").getTime(),
      genres: ["Drama", "Romance", "Musical"],
      services: ["Netflix", "Prime Video"],
    },
    {
      id: 17,
      title: "Avengers: Endgame",
      year: 2019,
      poster: "/api/placeholder/300/450",
      rating: 4,
      watchedDate: "Dec 03",
      watchedTimestamp: new Date("2023-12-03").getTime(),
      genres: ["Action", "Adventure", "Sci-Fi"],
      services: ["Disney+", "Prime Video"],
    },
    {
      id: 18,
      title: "The Social Network",
      year: 2010,
      poster: "/api/placeholder/300/450",
      rating: 4,
      watchedDate: "Dec 01",
      watchedTimestamp: new Date("2023-12-01").getTime(),
      genres: ["Drama", "Biography"],
      services: ["Netflix", "Prime Video"],
    },
    {
      id: 19,
      title: "Casablanca",
      year: 1942,
      poster: "/api/placeholder/300/450",
      rating: 5,
      watchedDate: "Nov 28",
      watchedTimestamp: new Date("2023-11-28").getTime(),
      genres: ["Drama", "Romance"],
      services: ["HBO Max", "Prime Video"],
    },
    {
      id: 20,
      title: "Citizen Kane",
      year: 1941,
      poster: "/api/placeholder/300/450",
      rating: 4,
      watchedDate: "Nov 25",
      watchedTimestamp: new Date("2023-11-25").getTime(),
      genres: ["Drama"],
      services: ["HBO Max", "Paramount+"],
    },
  ];

  // Filter and sort movies based on current filters
  const filteredMovies = useMemo(() => {
    let filtered = [...allMovies];

    // Filter by rating
    if (filters.rating !== "all") {
      const ratingValue = parseInt(filters.rating);
      filtered = filtered.filter((movie) => movie.rating === ratingValue);
    }

    // Filter by decade
    if (filters.decade !== "all") {
      const decade = parseInt(filters.decade.replace("s", ""));
      filtered = filtered.filter((movie) => {
        const movieDecade = Math.floor(movie.year / 10) * 10;
        return movieDecade === decade;
      });
    }

    // Filter by genre
    if (filters.genre !== "all") {
      filtered = filtered.filter((movie) =>
        movie.genres.some(
          (genre) => genre.toLowerCase() === filters.genre.toLowerCase()
        )
      );
    }

    // Filter by service
    if (filters.service !== "all") {
      filtered = filtered.filter((movie) =>
        movie.services.some(
          (service) => service.toLowerCase() === filters.service.toLowerCase()
        )
      );
    }

    // Sort movies
    switch (filters.sortBy) {
      case "rating":
        filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      case "watched":
        filtered.sort((a, b) => b.watchedTimestamp - a.watchedTimestamp);
        break;
      case "title":
        filtered.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case "release":
      default:
        filtered.sort((a, b) => b.year - a.year);
        break;
    }

    return filtered;
  }, [allMovies, filters]);

  return (
    <div className="bg-background min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-4">
          <p className="text-cinema-text-muted text-sm">
            Showing {filteredMovies.length} of {allMovies.length} films
          </p>
        </div>

        {filteredMovies.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-cinema-text-muted text-lg mb-2">
              No films match your current filters
            </p>
            <p className="text-cinema-text-subtle">
              Try adjusting your filters to see more results
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-4">
            {filteredMovies.map((movie) => (
              <MovieCardCard
                key={movie.id}
                title={movie.title}
                year={movie.year}
                poster={movie.poster}
                rating={movie.rating}
                watchedDate={movie.watchedDate}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieList;
