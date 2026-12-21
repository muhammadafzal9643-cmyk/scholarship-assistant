import { redirect } from "next/navigation";
import { getLocale } from "@/lib/locale";
import { getDictionary } from "@/lib/i18n";
import { getSessionUser } from "@/lib/auth";
import LocaleProvider from "@/app/sign-in/locale-context";
import AuthForm from "@/app/sign-in/auth-form";

export default async function SignInPage() {
  const locale = await getLocale();
  const t = getDictionary(locale);
  const user = await getSessionUser();
  if (user) redirect("/");

  return (
    <LocaleProvider dictionary={t}>
      <div className="py-8">
        <AuthForm />
      </div>
    </LocaleProvider>
  );
}
