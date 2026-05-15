import type { Adapter, AdapterUser } from "@auth/core/adapters";
import { prisma } from "./prisma";

function toAdapterUser(user: { id: string; name: string | null; email: string }): AdapterUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    emailVerified: null,
    image: null,
  };
}

export function PrismaAdapter(): Adapter {
  return {
    createUser: async (data) => {
      const user = await prisma.user.create({
        data: {
          email: data.email,
          name: data.name ?? null,
          hashedPassword: "",
        },
      });
      return toAdapterUser(user);
    },
    getUser: async (id) => {
      const user = await prisma.user.findUnique({ where: { id } });
      return user ? toAdapterUser(user) : null;
    },
    getUserByEmail: async (email) => {
      const user = await prisma.user.findUnique({ where: { email } });
      return user ? toAdapterUser(user) : null;
    },
    updateUser: async (data) => {
      const user = await prisma.user.update({
        where: { id: data.id! },
        data: {
          name: data.name ?? undefined,
          email: data.email ?? undefined,
        },
      });
      return toAdapterUser(user);
    },
    linkAccount: async () => undefined as any,
    createSession: async () => null as any,
    getSessionAndUser: async () => null,
    updateSession: async () => null as any,
    deleteSession: async () => undefined as any,
    createVerificationToken: async () => null,
    useVerificationToken: async () => null,
  };
}
