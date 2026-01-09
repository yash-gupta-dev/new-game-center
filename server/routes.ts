import type { Express } from "express";
import { createServer, type Server } from "http";
import { setupAuth, registerAuthRoutes } from "./replit_integrations/auth";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Setup Auth
  await setupAuth(app);
  registerAuthRoutes(app);

  // Seed Database
  await seedDatabase();

  app.get(api.games.list.path, async (req, res) => {
    const input = api.games.list.input?.parse(req.query);
    const games = await storage.getGames(input);
    res.json(games);
  });

  app.get(api.games.get.path, async (req, res) => {
    const game = await storage.getGame(Number(req.params.id));
    if (!game) {
      return res.status(404).json({ message: 'Game not found' });
    }
    res.json(game);
  });

  app.post(api.games.create.path, async (req, res) => {
    try {
      const input = api.games.create.input.parse(req.body);
      const game = await storage.createGame(input);
      res.status(201).json(game);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  return httpServer;
}

// Seed function
export async function seedDatabase() {
  const games = await storage.getGames();
  if (games.length === 0) {
    await storage.createGame({
      title: "Cyber Conflict 2077",
      description: "Join the resistance in the ultimate open-world shooter.",
      thumbnailUrl: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=1000",
      gameUrl: "https://replit.com", // Placeholder
      category: "Shooters",
      featured: true,
      trending: true,
      rating: 95
    });
    
    await storage.createGame({
      title: "Neon Burst",
      description: "High speed puzzle racing in a neon city.",
      thumbnailUrl: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=1000",
      gameUrl: "https://replit.com",
      category: "Racing",
      featured: false,
      trending: true,
      rating: 88
    });

    await storage.createGame({
      title: "Space Invaders Remastered",
      description: "Classic arcade action with modern graphics.",
      thumbnailUrl: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&q=80&w=1000",
      gameUrl: "https://replit.com",
      category: "Arcade",
      featured: false,
      trending: false,
      rating: 92
    });

     await storage.createGame({
      title: "Pixel Quest",
      description: "An epic 8-bit adventure.",
      thumbnailUrl: "https://images.unsplash.com/photo-1551103782-8ab07afd45c1?auto=format&fit=crop&q=80&w=1000",
      gameUrl: "https://replit.com",
      category: "RPG",
      featured: false,
      trending: true,
      rating: 90
    });
  }
}
