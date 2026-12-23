import "server-only";
import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { jwt } from "better-auth/plugins";
import { nextCookies } from "better-auth/next-js";
import { MongoClient } from "mongodb";
import { env } from "@/lib/env";

// Reuse one Mongo client across hot reloads / serverless invocations.
const globalForMongo = globalThis as unknown as { mongoClient?: MongoClient };
const client = globalForMongo.mongoClient ?? new MongoClient(env.mongodbUri);
if (process.env.NODE_ENV !== "production") globalForMongo.mongoClient = client;

const googleConfigured = Boolean(env.googleClientId && env.googleClientSecret);

export const auth = betterAuth({
  appName: "TogetherWe",
  baseURL: env.betterAuthUrl,
  secret: env.betterAuthSecret,
  database: mongodbAdapter(client.db()),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
  },
  ...(googleConfigured
    ? {
        socialProviders: {
          google: {
            clientId: env.googleClientId,
            clientSecret: env.googleClientSecret,
          },
        },
      }
    : {}),
  plugins: [
    // Issues the JWTs the Express API verifies through /api/auth/jwks.
    jwt({
      jwt: {
        issuer: env.betterAuthUrl,
        audience: env.betterAuthUrl,
        expirationTime: "1h",
        definePayload: ({ user }) => ({
          id: user.id,
          email: user.email,
          name: user.name,
          image: user.image ?? null,
        }),
      },
    }),
    nextCookies(),
  ],
});

export type Session = typeof auth.$Infer.Session;
