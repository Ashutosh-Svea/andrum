import type { Express, Request, Response } from "express";
import { createServer, type Server } from "node:http";
import { storage } from "./storage";
import { insertUserSchema, insertPracticeHistorySchema } from "@shared/schema";

// ASP.NET Migration Notes:
// - Express routes map to ASP.NET Controllers
// - Each route handler maps to a Controller action method
// - Use [ApiController] and [Route("api/[controller]")] attributes
// - Use [HttpGet], [HttpPost], [HttpPut], [HttpDelete] attributes for actions
// - Inject IStorageService via constructor

// Example ASP.NET Controller:
// [ApiController]
// [Route("api/[controller]")]
// public class UsersController : ControllerBase
// {
//     private readonly IStorageService _storage;
//     public UsersController(IStorageService storage) => _storage = storage;
//
//     [HttpGet("{id}")]
//     public async Task<ActionResult<User>> GetUser(string id)
//     {
//         var user = await _storage.GetUserAsync(id);
//         if (user == null) return NotFound();
//         return Ok(user);
//     }
// }

export async function registerRoutes(app: Express): Promise<Server> {
  
  // ===================
  // USER ROUTES
  // ===================
  
  // Get user by ID
  // ASP.NET: [HttpGet("{id}")]
  // public async Task<ActionResult<User>> GetUser(string id)
  app.get("/api/users/:id", async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const user = await storage.getUser(id);
      
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      
      return res.json(user);
    } catch (error) {
      console.error("Error getting user:", error);
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  // Create new user
  // ASP.NET: [HttpPost]
  // public async Task<ActionResult<User>> CreateUser([FromBody] CreateUserDto dto)
  app.post("/api/users", async (req: Request, res: Response) => {
    try {
      const parsed = insertUserSchema.safeParse(req.body);
      
      if (!parsed.success) {
        return res.status(400).json({ error: "Invalid user data", details: parsed.error });
      }
      
      const user = await storage.createUser(parsed.data);
      return res.status(201).json(user);
    } catch (error) {
      console.error("Error creating user:", error);
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  // Update user settings
  // ASP.NET: [HttpPut("{id}")]
  // public async Task<ActionResult<User>> UpdateUser(string id, [FromBody] UpdateUserDto dto)
  app.put("/api/users/:id", async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const parsed = insertUserSchema.partial().safeParse(req.body);
      
      if (!parsed.success) {
        return res.status(400).json({ error: "Invalid user data", details: parsed.error });
      }
      
      const user = await storage.updateUser(id, parsed.data);
      
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      
      return res.json(user);
    } catch (error) {
      console.error("Error updating user:", error);
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  // ===================
  // PRACTICE HISTORY ROUTES
  // ===================

  // Get practice history for user
  // ASP.NET: [HttpGet]
  // [Route("api/users/{userId}/history")]
  // public async Task<ActionResult<List<PracticeHistory>>> GetHistory(string userId, [FromQuery] int limit = 50)
  app.get("/api/users/:userId/history", async (req: Request, res: Response) => {
    try {
      const { userId } = req.params;
      const limit = parseInt(req.query.limit as string) || 50;
      
      const history = await storage.getPracticeHistory(userId, limit);
      return res.json(history);
    } catch (error) {
      console.error("Error getting practice history:", error);
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  // Get today's practice count for user
  // ASP.NET: [HttpGet]
  // [Route("api/users/{userId}/history/today/count")]
  // public async Task<ActionResult<int>> GetTodayCount(string userId)
  app.get("/api/users/:userId/history/today/count", async (req: Request, res: Response) => {
    try {
      const { userId } = req.params;
      
      const count = await storage.getTodayPracticeCount(userId);
      return res.json({ count });
    } catch (error) {
      console.error("Error getting today's practice count:", error);
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  // Create practice history entry
  // ASP.NET: [HttpPost]
  // [Route("api/history")]
  // public async Task<ActionResult<PracticeHistory>> CreateHistory([FromBody] CreateHistoryDto dto)
  app.post("/api/history", async (req: Request, res: Response) => {
    try {
      const parsed = insertPracticeHistorySchema.safeParse(req.body);
      
      if (!parsed.success) {
        return res.status(400).json({ error: "Invalid history data", details: parsed.error });
      }
      
      const history = await storage.createPracticeHistory(parsed.data);
      return res.status(201).json(history);
    } catch (error) {
      console.error("Error creating practice history:", error);
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  // ===================
  // HEALTH CHECK
  // ===================
  
  // ASP.NET: Add health check middleware in Program.cs
  // app.MapHealthChecks("/api/health");
  app.get("/api/health", (_req: Request, res: Response) => {
    return res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  const httpServer = createServer(app);
  return httpServer;
}
