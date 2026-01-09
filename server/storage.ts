import { db } from "./db";
import {
  users, games,
  type User, type InsertUser,
  type Game, type InsertGame
} from "@shared/schema";
import { eq, ilike, or, desc } from "drizzle-orm";
import session from "express-session";
import connectPg from "connect-pg-simple";
import { pool } from "./db";

const PostgresSessionStore = connectPg(session);

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Game methods
  getGames(params?: { category?: string, search?: string, featured?: boolean, trending?: boolean }): Promise<Game[]>;
  getGame(id: number): Promise<Game | undefined>;
  createGame(game: InsertGame): Promise<Game>;
  
  sessionStore: session.Store;
}

export class DatabaseStorage implements IStorage {
  sessionStore: session.Store;

  constructor() {
    this.sessionStore = new PostgresSessionStore({
      pool,
      createTableIfMissing: true,
    });
  }

  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async getGames(params?: { category?: string, search?: string, featured?: boolean, trending?: boolean }): Promise<Game[]> {
    let query = db.select().from(games);
    
    const conditions = [];
    if (params?.category) conditions.push(eq(games.category, params.category));
    if (params?.featured) conditions.push(eq(games.featured, true));
    if (params?.trending) conditions.push(eq(games.trending, true));
    if (params?.search) {
      conditions.push(or(
        ilike(games.title, `%${params.search}%`),
        ilike(games.description, `%${params.search}%`)
      ));
    }

    if (conditions.length > 0) {
      // @ts-ignore
      query = query.where(or(...conditions));
    }

    return await query.orderBy(desc(games.createdAt));
  }

  async getGame(id: number): Promise<Game | undefined> {
    const [game] = await db.select().from(games).where(eq(games.id, id));
    return game;
  }

  async createGame(insertGame: InsertGame): Promise<Game> {
    const [game] = await db.insert(games).values(insertGame).returning();
    return game;
  }
}

export const storage = new DatabaseStorage();
