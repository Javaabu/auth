import { Password, Submit } from "@javaabu/forms";

import { AuthCard } from "../components/AuthCard";
import { AuthForm } from "../components/AuthForm";
import { PasskeyButton } from "../components/PasskeyButton";
import { t } from "../lib/strings";
import type { ConfirmPasswordPageProps } from "../types";

export default function ConfirmPassword({ urls, strings, can_use_passkeys }: ConfirmPasswordPageProps) {
  return (
    <AuthCard title={t(strings, "confirm_password_title")} description={t(strings, "confirm_password_help")} page="confirm-password">
      <AuthForm action={urls["password.confirm.store"]} method="post">
        <Password name="password" label={t(strings, "password")} required autoFocus autoComplete="current-password" />
        <Submit size="lg" className="w-full touch:min-h-11">{t(strings, "confirm")}</Submit>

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
      </AuthForm>
    </AuthCard>
  );
}
