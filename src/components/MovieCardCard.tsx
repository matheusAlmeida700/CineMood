import { Star } from "lucide-react";

interface MovieCardProps {
  title: string;
  year: number;
  poster: string;
  rating?: number;
  watchedDate?: string;
}

const MovieCardCard = ({ title, year, poster, rating, watchedDate }: MovieCardProps) => {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-3 h-3 ${
          i < rating
            ? "fill-cinema-accent text-cinema-accent"
            : "text-cinema-text-subtle"
        }`}
      />
    ));
  };

  return (
    <div className="group cursor-pointer">
      <div className="relative overflow-hidden rounded-md mb-2">
        <img
          src={poster}
          alt={`${title} (${year})`}
          className="w-full aspect-[2/3] object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
        
        {rating && (
          <div className="absolute bottom-2 left-2 flex space-x-1">
            {renderStars(rating)}
          </div>
        )}
      </div>
      
      <div className="space-y-1">
        <h3 className="text-sm font-medium text-cinema-text line-clamp-2 group-hover:text-cinema-accent transition-colors">
          {title}
        </h3>
        <p className="text-xs text-cinema-text-muted">{year}</p>
        {watchedDate && (
          <p className="text-xs text-cinema-text-subtle">Watched {watchedDate}</p>
        )}
      </div>
    </div>
  );
};

export default MovieCardCard;