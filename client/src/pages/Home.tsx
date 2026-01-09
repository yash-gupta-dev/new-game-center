import { useGames } from "@/hooks/use-games";
import { GameCard } from "@/components/GameCard";
import { Button } from "@/components/ui/button";
import { ChevronRight, Zap, Flame } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  const { data: featuredGames, isLoading: isFeaturedLoading } = useGames({ featured: true });
  const { data: trendingGames, isLoading: isTrendingLoading } = useGames({ trending: true });
  const { data: allGames, isLoading: isAllLoading } = useGames();

  // Simple loading skeleton
  if (isFeaturedLoading || isTrendingLoading || isAllLoading) {
    return (
      <div className="p-8 space-y-8 animate-pulse">
        <div className="h-64 bg-card/50 rounded-2xl w-full" />
        <div className="h-8 bg-card/50 rounded w-48" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[1,2,3,4].map(i => <div key={i} className="aspect-square bg-card/50 rounded-xl" />)}
        </div>
      </div>
    );
  }

  const heroGame = featuredGames?.[0];

  return (
    <div className="min-h-screen pb-20">
      {/* Hero Section */}
      {heroGame && (
        <section className="relative h-[400px] lg:h-[500px] rounded-3xl overflow-hidden mb-12 group">
          <div className="absolute inset-0">
             <img 
               src={heroGame.thumbnailUrl} 
               alt={heroGame.title} 
               className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
             <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-transparent" />
          </div>

          <div className="absolute bottom-0 left-0 p-8 lg:p-12 max-w-2xl">
            <div className="mb-4 inline-flex items-center px-3 py-1 rounded-full bg-primary/20 border border-primary/50 text-primary text-xs font-bold uppercase tracking-widest backdrop-blur-sm shadow-[0_0_10px_rgba(0,243,255,0.3)]">
              <Zap className="w-3 h-3 mr-2" /> Featured Game
            </div>
            <h1 className="text-4xl lg:text-6xl font-display font-black text-white mb-4 drop-shadow-xl uppercase tracking-tighter">
              {heroGame.title}
            </h1>
            <p className="text-muted-foreground text-lg mb-8 line-clamp-2 max-w-xl">
              {heroGame.description}
            </p>
            <div className="flex gap-4">
              <Link href={`/game/${heroGame.id}`}>
                <Button className="h-12 px-8 bg-primary text-black font-bold uppercase tracking-wider hover:bg-white hover:shadow-[0_0_20px_rgba(255,255,255,0.6)] transition-all duration-300 rounded-none skew-x-[-10deg]">
                  <span className="skew-x-[10deg]">Play Now</span>
                </Button>
              </Link>
              <Button variant="outline" className="h-12 px-8 border-white/20 text-white hover:bg-white/10 hover:border-white rounded-none skew-x-[-10deg] transition-all">
                <span className="skew-x-[10deg]">More Info</span>
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* Categories Scroller - Could be a component */}
      <section className="mb-12">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl text-white font-display">Categories</h2>
          <Link href="/categories" className="text-primary text-sm flex items-center hover:underline">
            View All <ChevronRight className="w-4 h-4 ml-1" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {['Action', 'RPG', 'Strategy', 'Sports', 'Puzzle', 'Racing'].map((cat) => (
            <div 
              key={cat}
              className="group relative h-24 rounded-xl bg-card border border-border flex items-center justify-center cursor-pointer hover:border-primary transition-all duration-300 overflow-hidden"
            >
              <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="font-display font-bold text-lg text-muted-foreground group-hover:text-primary transition-colors z-10 uppercase tracking-widest">
                {cat}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Trending Games */}
      <section className="mb-12">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
             <div className="p-2 bg-secondary/10 rounded-lg">
                <Flame className="w-5 h-5 text-secondary" />
             </div>
             <h2 className="text-2xl text-white font-display">Trending Now</h2>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trendingGames?.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
          {(!trendingGames || trendingGames.length === 0) && (
            <div className="col-span-full text-center py-12 text-muted-foreground">
              No trending games found.
            </div>
          )}
        </div>
      </section>

      {/* All Games Grid */}
      <section>
        <h2 className="text-2xl text-white font-display mb-6">All Games</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {allGames?.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </section>
    </div>
  );
}
