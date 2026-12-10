import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { database } from "./database.js";

const app = express();
const port = Number(process.env.PORT ?? 5000);
const clientUrl = process.env.CLIENT_URL ?? "http://localhost:5173";
const jwtSecret = process.env.JWT_SECRET ?? "development-only-change-this-secret";

app.use(helmet());
app.use(cors({ origin: clientUrl, credentials: true }));
app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());

interface UserRow {
  id: number;
  name: string;
  email: string;
  password_hash: string;
  created_at: string;
}

interface AuthPayload {
  sub: number;
  email: string;
  name: string;
}

function createToken(user: Pick<UserRow, "id" | "email" | "name">) {
  return jwt.sign(
    { sub: user.id, email: user.email, name: user.name } satisfies AuthPayload,
    jwtSecret,
    { expiresIn: "7d" },
  );
}

function setAuthCookie(res: express.Response, token: string) {
  res.cookie("eshop_token", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
}

function requireAuth(req: express.Request, res: express.Response, next: express.NextFunction) {
  const token = req.cookies?.eshop_token as string | undefined;
  if (!token) {
    res.status(401).json({ message: "Authentication required" });
    return;
  }

  try {
    res.locals.user = jwt.verify(token, jwtSecret) as unknown as AuthPayload;
    next();
  } catch {
    res.status(401).json({ message: "Invalid or expired session" });
  }
}

const authSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(8).max(72),
});

const registerSchema = authSchema.extend({
  name: z.string().trim().min(2).max(80),
});

app.get("/api/health", (_req, res) => res.json({ status: "ok" }));

app.post("/api/auth/register", async (req, res) => {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ message: "Please provide a valid name, email, and password" });
    return;
  }

  const email = parsed.data.email.toLowerCase();
  const existing = database.prepare("SELECT id FROM users WHERE email = ?").get(email);
  if (existing) {
    res.status(409).json({ message: "An account with this email already exists" });
    return;
  }

  const passwordHash = await bcrypt.hash(parsed.data.password, 12);
  const result = database.prepare(
    "INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)",
  ).run(parsed.data.name, email, passwordHash);

  const user = { id: Number(result.lastInsertRowid), name: parsed.data.name, email };
  setAuthCookie(res, createToken(user));
  res.status(201).json({ user });
});

app.post("/api/auth/login", async (req, res) => {
  const parsed = authSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ message: "Email and password are required" });
    return;
  }

  const email = parsed.data.email.toLowerCase();
  const user = database.prepare(
    "SELECT id, name, email, password_hash, created_at FROM users WHERE email = ?",
  ).get(email) as UserRow | undefined;

  if (!user || !(await bcrypt.compare(parsed.data.password, user.password_hash))) {
    res.status(401).json({ message: "Invalid email or password" });
    return;
  }

  setAuthCookie(res, createToken(user));
  res.json({ user: { id: user.id, name: user.name, email: user.email } });
});

app.get("/api/auth/me", requireAuth, (_req, res) => {
  const auth = res.locals.user as AuthPayload;
  res.json({ user: { id: auth.sub, name: auth.name, email: auth.email } });
});

app.post("/api/auth/logout", (_req, res) => {
  res.clearCookie("eshop_token", { httpOnly: true, sameSite: "lax" });
  res.json({ message: "Logged out" });
});

const checkoutSchema = z.object({
  items: z.array(z.object({
    id: z.number(),
    title: z.string(),
    price: z.number().nonnegative(),
    qty: z.number().int().positive(),
  })).min(1),
});

app.post("/api/orders/checkout", requireAuth, (req, res) => {
  const parsed = checkoutSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ message: "Invalid cart items" });
    return;
  }

  const auth = res.locals.user as AuthPayload;
  const total = parsed.data.items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const result = database.prepare(
    "INSERT INTO orders (user_id, total, items) VALUES (?, ?, ?)",
  ).run(auth.sub, total, JSON.stringify(parsed.data.items));

  res.status(201).json({ orderId: Number(result.lastInsertRowid), total });
});

app.listen(port, () => {
  console.log(`E-Shop API running at http://localhost:${port}`);
});
