import { AuthOptions } from "next-auth";
import GitHubProvider from "next-auth/providers/github";
import CredentialsProvider from "next-auth/providers/credentials";
import type { PrismaClient } from "@prisma/client";

// Prevent multiple instances of Prisma Client in development
declare global {
  var prisma: PrismaClient | undefined;
}

let prisma: PrismaClient | undefined;
let adapter: any;

// Safely attempt to load Prisma, enabling build even if generation failed
try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const { PrismaClient } = require("@prisma/client");
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const { PrismaAdapter } = require("@auth/prisma-adapter");

  if (process.env.DATABASE_URL) {
    prisma = global.prisma || new PrismaClient();

    if (process.env.NODE_ENV === "development") {
      global.prisma = prisma;
    }

    adapter = PrismaAdapter(prisma);
  }
} catch (error) {
  console.warn("Prisma Client not initialized. Database features will be disabled.", error);
}

export const authOptions: AuthOptions = {
  // Only use adapter if initialized successfully
  adapter: adapter,
  providers: [
    // We will use GitHub for simplicity, but you can add others like Google, Email, etc.
    GitHubProvider({
      clientId: process.env.GITHUB_ID || "dummy-id",
      clientSecret: process.env.GITHUB_SECRET || "dummy-secret",
    }),
    // Add Credentials Provider for Admin Access
    {
      id: "credentials",
      name: "Credentials",
      type: "credentials",
      credentials: {
        username: { label: "Username", type: "text", placeholder: "admin" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        // Hardcoded password check as requested by user
        const isValidPassword = credentials?.password === "Tyughj098@26";
        const isValidUser = credentials?.username === "admin" || credentials?.username === "admin@dreamania.code";

        if (isValidPassword && isValidUser) {
          // Fetch the actual admin user from DB so the ID matches relations
          if (!prisma) return null;

          const user = await prisma.user.findUnique({
            where: { email: "admin@dreamania.code" }
          });

          if (user) {
            return {
              id: user.id,
              name: user.name,
              email: user.email,
              image: user.image,
            };
          }
        }
        return null;
      }
    },
  ],
  secret: process.env.NEXTAUTH_SECRET || "temporary-secret-for-debugging-123",
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login", // Custom login page path
  },
  callbacks: {
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id as string;
        session.user.name = token.name;
        session.user.email = token.email;
        session.user.image = token.picture;
      }
      return session;
    },
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
      }
      return token;
    },
  },
},
  debug: true, // Enable debug messages for development
};

console.log("NextAuth Config:", {
  hasGithubId: !!process.env.GITHUB_ID,
  hasGithubSecret: !!process.env.GITHUB_SECRET,
  hasNextAuthSecret: !!process.env.NEXTAUTH_SECRET,
  nodeEnv: process.env.NODE_ENV,
});