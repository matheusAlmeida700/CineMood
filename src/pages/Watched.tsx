import { useState } from "react";
import Header from "../components/Header";
import UserProfile from "../components/UserProfile";
import MovieFilters from "../components/MovieFilters";
import MovieList, { type FilterState } from "../components/MovieList";
import Footer from "../components/Footer";

const Watched = () => {
  const [filters, setFilters] = useState<FilterState>({
    rating: "all",
    decade: "all",
    genre: "all",
    service: "all",
    sortBy: "release",
  });

  const handleFiltersChange = (newFilters: FilterState) => {
    setFilters(newFilters);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <UserProfile />
      <MovieFilters filters={filters} onFiltersChange={handleFiltersChange} />
      <MovieList filters={filters} />
      <Footer />
    </div>
  );
};

export default Watched;
