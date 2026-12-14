import { Errors, Submit, Text } from "@javaabu/forms";
import { Button, Icon, LinkButton } from "@javaabu/onu";
import { useState } from "react";

import { AuthCard } from "../components/AuthCard";
import { AuthForm } from "../components/AuthForm";
import { t } from "../lib/strings";
import type { AuthPageProps } from "../types";

export default function TwoFactorChallenge({ urls, strings }: AuthPageProps<"two-factor.login.store" | "login">) {
  const [recovery, setRecovery] = useState(false);

  return (
    <AuthCard
      title={t(strings, "two_factor_title")}
      description={t(strings, recovery ? "recovery_code_help" : "two_factor_help")}
      page="two-factor-challenge"
      media={
        <div className="grid size-12 place-items-center rounded-full bg-primary/10 text-primary">
          <Icon name={recovery ? "key" : "lock"} className="size-6" />
        </div>
      }
    >
      <AuthForm key={recovery ? "recovery" : "code"} action={urls["two-factor.login.store"]} method="post">
        {recovery ? (
          <Text name="recovery_code" label={t(strings, "recovery_code")} required autoFocus autoComplete="off" spellCheck={false} dir="ltr" />
        ) : (
          <Text name="code" label={t(strings, "code")} required autoFocus autoComplete="one-time-code" inputMode="numeric" maxLength={6} dir="ltr" />
        )}

        <Errors firstOnly={false} name={recovery ? "code" : "recovery_code"} />

        <Submit size="lg" className="w-full touch:min-h-11">{t(strings, "continue")}</Submit>

        <div className="grid gap-2 border-t pt-4">
          <Button
            type="button"
            variant="link"
            startIcon={recovery ? "lock" : "key"}
            onClick={() => setRecovery(!recovery)}
            className="touch:min-h-11"
          >
            {t(strings, recovery ? "use_authenticator_code" : "use_recovery_code")}
          </Button>
          <LinkButton href={urls.login} variant="link" startIcon="back" className="touch:min-h-11">
            {t(strings, "back_to_sign_in")}
          </LinkButton>
        </div>
      </AuthForm>
    </AuthCard>
  );
}
