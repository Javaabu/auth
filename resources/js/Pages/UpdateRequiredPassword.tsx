import { t } from "../lib/strings";
import type { AuthPageProps } from "../types";
import { Form, FormField, PasswordInput, SubmitButton } from "@javaabu/onu";

import { AuthCard } from "../components/AuthCard";
import { submitAuth } from "../lib/submitAuth";

export default function UpdateRequiredPassword({ urls, strings }: AuthPageProps<"password.required.update">) {
  return (
    <AuthCard
      title={t(strings, "choose_new_password")}
      description={t(strings, "password_update_required")}
      page="update-required-password"
    >
      <Form
        className="gap-5 px-(--card-spacing)"
        noValidate
        onSubmit={(values) => submitAuth(urls["password.required.update"], values, { method: "put" })}
      >
        <FormField name="current_password" label={t(strings, "current_password")} required>
          <PasswordInput autoComplete="current-password" />
        </FormField>
        <FormField name="password" label={t(strings, "new_password")} required>
          <PasswordInput autoComplete="new-password" />
        </FormField>
        <FormField name="password_confirmation" label={t(strings, "confirm_password")} required>
          <PasswordInput autoComplete="new-password" />
        </FormField>
        <SubmitButton size="lg" className="w-full touch:min-h-11">
          {t(strings, "save_password")}
        </SubmitButton>
      </Form>
    </AuthCard>
  );
}
