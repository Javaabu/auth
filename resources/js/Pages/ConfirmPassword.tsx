import { PasskeyButton } from "../components/PasskeyButton";
import { t } from "../lib/strings";
import type { ConfirmPasswordPageProps } from "../types";
import { Form, FormField, PasswordInput, SubmitButton } from "@javaabu/onu";

import { AuthCard } from "../components/AuthCard";
import { submitAuth } from "../lib/submitAuth";

export default function ConfirmPassword({ urls, strings, can_use_passkeys }: ConfirmPasswordPageProps) {
  return (
    <AuthCard title={t(strings, "confirm_password_title")} description={t(strings, "confirm_password_help")} page="confirm-password">
      <Form className="gap-5 px-(--card-spacing)" noValidate onSubmit={(values) => submitAuth(urls["password.confirm.store"], values)}>
        <FormField name="password" label={t(strings, "password")} required>
          <PasswordInput autoFocus autoComplete="current-password" />
        </FormField>
        <SubmitButton size="lg" className="w-full touch:min-h-11">
          {t(strings, "confirm")}
        </SubmitButton>

        {can_use_passkeys && urls["passkey.confirm-options"] && urls["passkey.confirm"] && (
          <PasskeyButton
            mode="verify"
            optionsUrl={urls["passkey.confirm-options"]}
            url={urls["passkey.confirm"]}
            label={t(strings, "confirm_with_passkey")}
            unsupported={t(strings, "passkeys_unsupported")}
            failed={t(strings, "passkey_confirm_failed")}
            color="light"
            startIcon="key"
            className="w-full touch:min-h-11"
          />
        )}
      </Form>
    </AuthCard>
  );
}
