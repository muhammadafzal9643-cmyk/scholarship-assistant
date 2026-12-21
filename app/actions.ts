"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { prisma } from "@/lib/db";
import { destroySession, getSessionUser, signIn, signUp } from "@/lib/auth";
import { LOCALE_COOKIE } from "@/lib/locale";
import { isLocale } from "@/lib/i18n";

export async function toggleFavorite(opportunityId: string): Promise<"saved" | "removed" | "auth"> {
  const user = await getSessionUser();
  if (!user) return "auth";
  const existing = await prisma.favorite.findUnique({
    where: {
      userId_opportunityId: { userId: user.id, opportunityId },
    },
  });
  if (existing) {
    await prisma.favorite.delete({
      where: { userId_opportunityId: { userId: user.id, opportunityId } },
    });
    revalidatePath("/favorites");
    return "removed";
  }
  await prisma.favorite.create({ data: { userId: user.id, opportunityId } });
  revalidatePath("/favorites");
  return "saved";
}

export async function signInAction(
  _prev: string | null,
  formData: FormData,
): Promise<string | null> {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  if (!email || !password) return "required";
  const result = await signIn(email, password);
  if (!result.ok) return "invalid";
  return null;
}

export async function signUpAction(
  _prev: string | null,
  formData: FormData,
): Promise<string | null> {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  const name = String(formData.get("name") ?? "");
  if (!email || !password || !name) return "required";
  if (password.length < 8) return "weakPassword";
  const result = await signUp(email, password, name);
  if (!result.ok) return "emailTaken";
  return null;
}

export async function signOutAction(): Promise<void> {
  await destroySession();
  revalidatePath("/");
}

export async function setLocale(locale: string): Promise<void> {
  if (!isLocale(locale)) return;
  const store = await cookies();
  store.set(LOCALE_COOKIE, locale, { path: "/", maxAge: 60 * 60 * 24 * 365 });
}
