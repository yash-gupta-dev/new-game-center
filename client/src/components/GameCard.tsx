import { Play } from "lucide-react";
import { Link } from "wouter";
import { type Game } from "@shared/schema";
import { cn } from "@/lib/utils";

interface GameCardProps {
  game: Game;
  className?: string;
  aspectRatio?: "square" | "video";
}

export function GameCard({ game, className, aspectRatio = "square" }: GameCardProps) {
  return (
    <Link href={`/game/${game.id}`}>
      <div 
        className={cn(
          "group relative rounded-xl overflow-hidden bg-card border border-border cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(0,243,255,0.15)]",
          className
        )}
      >
        {/* Image Container */}
        <div className={cn(
          "w-full overflow-hidden relative",
          aspectRatio === "square" ? "aspect-square" : "aspect-video"
        )}>
          <img 
            src={game.thumbnailUrl} 
            alt={game.title} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-80 group-hover:opacity-100"
          />
          
          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />
          
          {/* Play Button Overlay */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-50 group-hover:scale-100">
            <div className="w-12 h-12 rounded-full bg-primary/90 flex items-center justify-center shadow-[0_0_20px_#00f3ff]">
              <Play className="w-5 h-5 text-black fill-black ml-1" />
            </div>
          </div>

          {/* Category Tag */}
          <div className="absolute top-3 left-3 px-2 py-1 rounded bg-black/60 backdrop-blur border border-white/10 text-[10px] uppercase font-bold text-primary tracking-wider">
            {game.category}
          </div>
        </div>

        {/* Content */}
        <div className="p-4 relative">
          {/* Neon line decoration */}
          <div className="absolute top-0 left-0 w-0 h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent group-hover:w-full transition-all duration-500" />
          
          <h3 className="font-display font-bold text-base text-foreground truncate group-hover:text-primary transition-colors">
            {game.title}
          </h3>
          
          <div className="flex items-center justify-between mt-2">
            <div className="flex items-center space-x-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <div 
                  key={star} 
                  className={cn(
                    "w-1 h-1 rounded-full",
                    star <= Math.round((game.rating || 0) / 20) 
                      ? "bg-secondary shadow-[0_0_5px_#bc13fe]" 
                      : "bg-muted-foreground/30"
                  )} 
                />
              ))}
            </div>
            <span className="text-xs text-muted-foreground group-hover:text-white transition-colors">
              {((game.plays || 0) / 1000).toFixed(1)}k plays
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
