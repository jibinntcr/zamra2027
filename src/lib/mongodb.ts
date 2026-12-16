import mongoose from "mongoose";

declare global {
  // eslint-disable-next-line no-var
  var __zamraMongooseCache:
    | {
        conn: typeof mongoose | null;
        promise: Promise<typeof mongoose> | null;
      }
    | undefined;
}

const cached =
  global.__zamraMongooseCache ??
  (global.__zamraMongooseCache = { conn: null, promise: null });

export interface DbConnectionResult {
  connected: boolean;
  mode: "mongodb" | "preview_fallback";
  statusMessage: string;
}

/**
 * Connects to MongoDB via Mongoose when `MONGODB_URI` is configured.
 * Gracefully reports `preview_fallback` when `MONGODB_URI` is unset or unreachable,
 * allowing local preview persistence while clearly surfacing configuration status.
 */
export async function connectToDatabase(): Promise<DbConnectionResult> {
  const uri = (process.env.MONGODB_URI || process.env.MONGO_URL)?.trim();

  if (!uri) {
    return {
      connected: false,
      mode: "preview_fallback",
      statusMessage:
        "MONGODB_URI is not yet configured in .env.local — running with local preview persistence (.data/enquiries.json). Add your MongoDB Atlas or MongoDB URI to enable live database storage."
    };
  }

  if (cached.conn && mongoose.connection.readyState === 1) {
    return {
      connected: true,
      mode: "mongodb",
      statusMessage: "Connected to live MongoDB database."
    };
  }

  try {
    if (!cached.promise) {
      const needsAdminAuthSource =
        uri.startsWith("mongodb://") &&
        uri.includes("@") &&
        !uri.includes("authSource=");

      cached.promise = mongoose.connect(uri, {
        dbName: "zamra_international",
        ...(needsAdminAuthSource ? { authSource: "admin" } : {}),
        bufferCommands: false,
        serverSelectionTimeoutMS: 5000
      });
    }
    cached.conn = await cached.promise;
    return {
      connected: true,
      mode: "mongodb",
      statusMessage: "Connected to live MongoDB database."
    };
  } catch (error) {
    cached.promise = null;
    const errMsg =
      error instanceof Error ? error.message : "Unknown MongoDB connection error";
    return {
      connected: false,
      mode: "preview_fallback",
      statusMessage: `MongoDB connection failed (${errMsg}) — falling back to local preview store.`
    };
  }
}
