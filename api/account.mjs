import { get, put, BlobPreconditionFailedError } from "@vercel/blob";
import { randomBytes, randomUUID, createHash, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { readFile, writeFile } from "node:fs/promises";

const local = !process.env.VERCEL && process.env.FIXNEAR_LOCAL === "1";
const key = "accounts-v1.json";
const empty = () => ({ users: [], bookings: [], sessions: [], attempts: {} });
async function load() {
  if (local)
    return {
      data: await readFile(".fixnear.json", "utf8")
        .then(JSON.parse)
        .catch((e) => {
          if (e.code === "ENOENT") return empty();
          throw e;
        }),
    };
  const file = await get(key, { access: "private", useCache: false });
  // Compressed reads prefix the same object version with W/. Blob conditional writes require the original tag.
  return file
    ? { data: await new Response(file.stream).json(), etag: file.blob.etag.replace(/^W\//, "") }
    : { data: empty() };
}
async function save({ data, etag }) {
  if (local) return writeFile(".fixnear.json", JSON.stringify(data), { mode: 0o600 });
  await put(key, JSON.stringify(data), {
    access: "private",
    addRandomSuffix: false,
    ...(etag ? { ifMatch: etag } : {}),
  });
}
const hash = (s) => createHash("sha256").update(s).digest("hex");
const derive = (password, salt) =>
  promisify(scrypt)(password, salt, 32, { N: 131072, r: 8, p: 1, maxmem: 192 * 1024 * 1024 });
const clean = (v, n = 100) => (typeof v === "string" ? v.trim().slice(0, n) : "");
function listing({ id, profile: p, area }) {
  return {
    id,
    name: p.name,
    title: p.category,
    specialty: p.category,
    area,
    yearsExperience: Number(p.years),
    about: p.description,
    availableToday: true,
    startingPrice: p.price,
    services: [{ name: p.category, price: p.price }],
  };
}
function view(db, user) {
  if (!user) return null;
  const { id, name, login, area, profile, available, role } = user;
  const providers = db.users.filter((u) => u.id !== id && u.profile && u.available).map(listing);
  const bookings = db.bookings.filter((b) => b.owner === id || b.provider.id === id);
  return { id, name, login, area, profile, available, role, providers, bookings };
}
export default function account(req, res) {
  return handler(req, res, 0);
}
async function handler(req, res, retry) {
  res.setHeader("Cache-Control", "private, no-store");
  const reply = (status, body) => {
    res.writeHead(status, { "Content-Type": "application/json" });
    res.end(JSON.stringify(body));
  };
  const fail = (error, status = 400) => reply(status, { error });
  try {
    if (
      req.method !== "POST" ||
      req.headers["x-fixnear"] !== "1" ||
      !req.headers["content-type"]?.startsWith("application/json")
    )
      return fail("Invalid request.", 403);
    const input = req.body;
    if (!input || JSON.stringify(input).length > 6000) return fail("Invalid request.");
    const { action } = input;
    const token = hash(req.headers.cookie?.match(/(?:^|; *)fn_session=([a-f0-9]+)/)?.[1] || "");
    const now = Date.now();
    const store = await load(),
      db = store.data;
    db.sessions = db.sessions.filter((s) => s.until > now);
    const session = db.sessions.find((s) => s.token === token);
    let user = db.users.find((u) => u.id === session?.id);
    const success = () => reply(200, { user: view(db, user) });
    if (action === "read") return success();
    let cookie;
    if (action === "signup" || action === "login") {
      const login = clean(input.login)
        .toLowerCase()
        .replace(/^(?=[+0-9])([0-9+ -]+)$/, (s) => s.replace(/[ -]/g, ""))
        .replace(/^(?:\+94|94|0)(7\d{8})$/, "$1");
      const password = input.password;
      if (!/^(7\d{8}|[a-z][a-z0-9_]{3,29})$/.test(login))
        return fail("Use a Sri Lankan mobile number or a username of 4–30 letters, digits or underscores.");
      if (typeof password !== "string" || password.length < 10 || password.length > 128)
        return fail("Use a password of 10–128 characters.");
      const ip = hash(req.headers["x-vercel-forwarded-for"] || req.socket.remoteAddress || "local");
      for (const k in db.attempts) if (db.attempts[k].until < now) delete db.attempts[k];
      const limit = (db.attempts[ip] ??= { count: 0, until: now + 600000 });
      if (limit.count >= 20) return fail("Too many attempts. Try again in ten minutes.", 429);
      const found = db.users.find((u) => u.login === login);
      const salt = found?.salt || randomBytes(16).toString("hex");
      const digest = await derive(password, salt);
      if (action === "signup") {
        const name = clean(input.name, 60);
        if (!name) return fail("Enter your name.");
        if (found) return fail("That login is already registered. Sign in instead.", 409);
        user = {
          id: randomUUID(),
          name,
          login,
          salt,
          digest: digest.toString("hex"),
          role: "customer",
          area: "Colombo 07",
          available: false,
        };
        db.users.push(user);
        limit.count++;
      } else {
        if (!found || !timingSafeEqual(Buffer.from(found.digest, "hex"), digest)) {
          limit.count++;
          await save(store);
          return fail("Incorrect login or password.", 401);
        }
        user = found;
      }
      cookie = randomBytes(32).toString("hex");
      db.sessions = db.sessions.filter((s) => s.token !== token);
      db.sessions.push({ id: user.id, token: hash(cookie), until: now + 604800000 });
    } else if (action === "logout") {
      db.sessions = db.sessions.filter((s) => s.token !== token);
      user = null;
      cookie = "";
    } else {
      if (!user || input.account !== user.id) return fail("Session changed. Please sign in again.", 401);
      const b = db.bookings.find((b) => b.id === input.id);
      switch (action) {
        case "area":
          if (!clean(input.area)) return fail("Enter your service area.");
          user.area = clean(input.area);
          break;
        case "profile": {
          const name = clean(input.name, 60),
            category = clean(input.category, 60),
            price = Number(input.price),
            years = Number(input.years);
          if (
            !name ||
            !category ||
            !Number.isInteger(price) ||
            price < 1 ||
            price > 10000000 ||
            !Number.isInteger(years) ||
            years < 0 ||
            years > 100
          )
            return fail("Enter your name, service, years of experience and a positive whole price in LKR.");
          if (!user.profile) user.available = true;
          user.profile = {
            name,
            category,
            price,
            years: String(years),
            description: clean(input.description, 500),
          };
          user.role = "provider";
          break;
        }
        case "role":
          if (!user.profile) return fail("Create a provider profile first.");
          user.role = input.role === "provider" ? "provider" : "customer";
          break;
        case "availability":
          if (!user.profile) return fail("Create your profile first.");
          user.available = input.available === true;
          break;
        case "book": {
          const pro = db.users.find(
            (u) => u.id === input.provider && u.available && u.profile && u.id !== user.id,
          );
          if (!pro || pro.profile.price !== input.price || pro.profile.category !== input.service)
            return fail("This listing changed. Refresh and choose a provider again.");
          const address = clean(input.address, 250),
            date = clean(input.date, 60);
          if (!date || !address) return fail("Enter an address and appointment time.");
          if (
            db.bookings.some(
              (x) =>
                x.provider.id === pro.id && x.date === date && !["Cancelled", "Rejected"].includes(x.status),
            )
          )
            return fail("This time is already booked. Choose another slot.");
          db.bookings.unshift({
            id: "FX-" + randomUUID(),
            owner: user.id,
            customer: user.name,
            provider: listing(pro),
            address,
            date,
            problem: clean(input.problem, 1000),
            price: pro.profile.price,
            service: pro.profile.category,
            status: "Requested",
            messages: [],
          });
          break;
        }
        case "status": {
          if (!b) return fail("Booking unavailable.");
          const options =
            b.owner === user.id
              ? { Requested: ["Cancelled"], Accepted: ["Cancelled"] }
              : b.provider.id === user.id
                ? {
                    Requested: ["Accepted", "Rejected"],
                    Accepted: ["On the way"],
                    "On the way": ["Completed"],
                  }
                : {};
          if (!options[b.status]?.includes(input.status))
            return fail("Booking changed. Refresh to check its status.", 409);
          b.status = input.status;
          break;
        }
        case "message":
          if (!b || ![b.owner, b.provider.id].includes(user.id) || !clean(input.text))
            return fail("Check the conversation and message.");
          b.messages.push({ sender: user.id, text: clean(input.text, 1000) });
          break;
        default:
          return fail("Unknown action.");
      }
    }
    await save(store);
    if (cookie !== undefined)
      res.setHeader(
        "Set-Cookie",
        "fn_session=" +
          cookie +
          "; Path=/; HttpOnly; SameSite=Lax; Max-Age=" +
          (cookie ? 604800 : 0) +
          (local ? "" : "; Secure"),
      );
    success();
  } catch (e) {
    if (e instanceof BlobPreconditionFailedError && retry < 2) return handler(req, res, retry + 1);
    console.error("Account storage", e.constructor.name, e.code);
    fail("Could not save or load your account. Please retry.", 503);
  }
}
