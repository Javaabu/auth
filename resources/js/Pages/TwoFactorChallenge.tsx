import { t } from "../lib/strings";
import type { AuthPageProps } from "../types";
import { Button, FieldErrors, Form, FormField, Icon, LinkButton, SubmitButton, TextInput, useFieldErrors } from "@javaabu/onu";
import { useState } from "react";

import { AuthCard } from "../components/AuthCard";
import { submitAuth } from "../lib/submitAuth";

function OtherMethodErrors({ recovery }: { recovery: boolean }) {
  const errors = useFieldErrors(recovery ? "code" : "recovery_code");
  return errors.length ? <FieldErrors errors={errors} /> : null;
}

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
      <Form
        key={recovery ? "recovery" : "code"}
        className="gap-5 px-(--card-spacing)"
        noValidate
        onSubmit={(values) => submitAuth(urls["two-factor.login.store"], values)}
      >
        {recovery ? (
          <FormField name="recovery_code" label={t(strings, "recovery_code")} required>
            <TextInput autoFocus autoComplete="off" spellCheck={false} dir="ltr" />
          </FormField>
        ) : (
          <FormField name="code" label={t(strings, "code")} required>
            <TextInput autoFocus autoComplete="one-time-code" inputMode="numeric" maxLength={6} dir="ltr" />
          </FormField>
        )}

        <OtherMethodErrors recovery={recovery} />

        <SubmitButton size="lg" className="w-full touch:min-h-11">
          {t(strings, "continue")}
        </SubmitButton>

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
      </Form>
    </AuthCard>
  );
}
