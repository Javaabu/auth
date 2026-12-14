import { Password, Submit } from "@javaabu/forms";

import { AuthCard } from "../components/AuthCard";
import { AuthForm } from "../components/AuthForm";
import { t } from "../lib/strings";
import type { AuthPageProps } from "../types";

export default function UpdateRequiredPassword({ urls, strings }: AuthPageProps<"password.required.update">) {
  return (
    <AuthCard
      title={t(strings, "choose_new_password")}
      description={t(strings, "password_update_required")}
      page="update-required-password"
    >
      <AuthForm action={urls["password.required.update"]} method="put">
        <Password name="current_password" label={t(strings, "current_password")} required autoComplete="current-password" />
        <Password name="password" label={t(strings, "new_password")} required autoComplete="new-password" />
        <Password name="password_confirmation" label={t(strings, "confirm_password")} required autoComplete="new-password" />
        <Submit size="lg" className="w-full touch:min-h-11">{t(strings, "save_password")}</Submit>
      </AuthForm>
    </AuthCard>
  );
}
