import { 
  users, 
  practiceHistory,
  type User, 
  type InsertUser,
  type PracticeHistory,
  type InsertPracticeHistory 
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, gte } from "drizzle-orm";

// ASP.NET Migration Notes:
// - IStorage interface maps to a C# interface (IStorageService)
// - DatabaseStorage class maps to a C# service class (StorageService)
// - Inject DbContext via constructor for Entity Framework
// - Use async/await with Entity Framework Core
// - Example: public async Task<User?> GetUserAsync(string id)
//            => await _context.Users.FindAsync(id);

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, user: Partial<InsertUser>): Promise<User | undefined>;
  
  // Practice history operations
  getPracticeHistory(userId: string, limit?: number): Promise<PracticeHistory[]>;
  getTodayPracticeCount(userId: string): Promise<number>;
  createPracticeHistory(history: InsertPracticeHistory): Promise<PracticeHistory>;
}

// ASP.NET: Replace with Entity Framework DbContext
// public class StorageService : IStorageService
// {
//     private readonly AppDbContext _context;
//     public StorageService(AppDbContext context) => _context = context;
// }
export class DatabaseStorage implements IStorage {
  
  // ASP.NET: public async Task<User?> GetUserAsync(string id)
  //          => await _context.Users.FindAsync(id);
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  // ASP.NET: public async Task<User> CreateUserAsync(InsertUser user)
  // {
  //     var newUser = new User { ...user };
  //     _context.Users.Add(newUser);
  //     await _context.SaveChangesAsync();
  //     return newUser;
  // }
  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  // ASP.NET: public async Task<User?> UpdateUserAsync(string id, UpdateUserDto updates)
  // {
  //     var user = await _context.Users.FindAsync(id);
  //     if (user == null) return null;
  //     user.WorkStartTime = updates.WorkStartTime ?? user.WorkStartTime;
  //     // ... other fields
  //     user.UpdatedAt = DateTime.UtcNow;
  //     await _context.SaveChangesAsync();
  //     return user;
  // }
  async updateUser(id: string, updates: Partial<InsertUser>): Promise<User | undefined> {
    const [user] = await db
      .update(users)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();
    return user || undefined;
  }

  // ASP.NET: public async Task<List<PracticeHistory>> GetPracticeHistoryAsync(string userId, int? limit)
  //          => await _context.PracticeHistory
  //              .Where(h => h.UserId == userId)
  //              .OrderByDescending(h => h.CompletedAt)
  //              .Take(limit ?? 50)
  //              .ToListAsync();
  async getPracticeHistory(userId: string, limit: number = 50): Promise<PracticeHistory[]> {
    return await db
      .select()
      .from(practiceHistory)
      .where(eq(practiceHistory.userId, userId))
      .orderBy(desc(practiceHistory.completedAt))
      .limit(limit);
  }

  // ASP.NET: public async Task<int> GetTodayPracticeCountAsync(string userId)
  // {
  //     var today = DateTime.UtcNow.Date;
  //     return await _context.PracticeHistory
  //         .Where(h => h.UserId == userId && h.CompletedAt >= today)
  //         .CountAsync();
  // }
  async getTodayPracticeCount(userId: string): Promise<number> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const result = await db
      .select()
      .from(practiceHistory)
      .where(
        and(
          eq(practiceHistory.userId, userId),
          gte(practiceHistory.completedAt, today)
        )
      );
    return result.length;
  }

  // ASP.NET: public async Task<PracticeHistory> CreatePracticeHistoryAsync(InsertPracticeHistory history)
  // {
  //     var newHistory = new PracticeHistory { ...history };
  //     _context.PracticeHistory.Add(newHistory);
  //     await _context.SaveChangesAsync();
  //     return newHistory;
  // }
  async createPracticeHistory(history: InsertPracticeHistory): Promise<PracticeHistory> {
    const [result] = await db
      .insert(practiceHistory)
      .values(history)
      .returning();
    return result;
  }
}

export const storage = new DatabaseStorage();
