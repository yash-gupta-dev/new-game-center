import { useCreateGame } from "@/hooks/use-games";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertGameSchema } from "@shared/schema";
import type { InsertGame } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Loader2 } from "lucide-react";
import { useState } from "react";

export default function Admin() {
  const { toast } = useToast();
  const createGame = useCreateGame();
  const [isPending, setIsPending] = useState(false);

  const form = useForm<InsertGame>({
    resolver: zodResolver(insertGameSchema),
    defaultValues: {
      title: "",
      description: "",
      category: "",
      gameUrl: "",
      thumbnailUrl: "",
      featured: false,
      trending: false,
      rating: 80,
    },
  });

  async function onSubmit(data: InsertGame) {
    setIsPending(true);
    try {
      await createGame.mutateAsync(data);
      toast({ title: "Success", description: "Game created successfully" });
      form.reset();
    } catch (error: any) {
      toast({ 
        title: "Error", 
        description: error.message || "Failed to create game", 
        variant: "destructive" 
      });
    } finally {
      setIsPending(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto p-8">
      <h1 className="text-3xl font-display font-bold text-white mb-8 neon-text">ADD NEW GAME</h1>
      
      <div className="bg-card border border-border p-8 rounded-xl">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-foreground">Game Title</FormLabel>
                  <FormControl>
                    <Input {...field} className="bg-background/50 border-white/10 text-white" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-foreground">Category</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Action, RPG, etc." className="bg-background/50 border-white/10 text-white" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="rating"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-foreground">Initial Rating (0-100)</FormLabel>
                    <FormControl>
                      <Input 
                        type="number" 
                        {...field} 
                        onChange={e => field.onChange(parseInt(e.target.value))} 
                        className="bg-background/50 border-white/10 text-white" 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-foreground">Description</FormLabel>
                  <FormControl>
                    <Textarea {...field} className="bg-background/50 border-white/10 text-white min-h-[100px]" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="gameUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-foreground">Game Embed URL (iframe source)</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="https://..." className="bg-background/50 border-white/10 text-white" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="thumbnailUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-foreground">Thumbnail URL</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="https://..." className="bg-background/50 border-white/10 text-white" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex gap-6">
              <FormField
                control={form.control}
                name="featured"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border border-white/10 p-4">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        className="data-[state=checked]:bg-primary data-[state=checked]:text-black border-white/30"
                      />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <FormLabel className="text-foreground">Featured Game</FormLabel>
                    </div>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="trending"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border border-white/10 p-4">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        className="data-[state=checked]:bg-secondary border-white/30"
                      />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <FormLabel className="text-foreground">Trending</FormLabel>
                    </div>
                  </FormItem>
                )}
              />
            </div>

            <Button type="submit" disabled={isPending} className="w-full bg-primary text-black font-bold uppercase h-12 hover:bg-white transition-colors">
              {isPending ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
              Publish Game
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
}
