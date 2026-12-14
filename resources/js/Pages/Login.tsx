import { SignInForm } from "@javaabu/forms/onu";
import { Callout, LinkButton } from "@javaabu/onu";
import { useRef } from "react";

import { PasskeyButton } from "../components/PasskeyButton";
import { authLabels, usernameField } from "../lib/authFields";
import { t } from "../lib/strings";
import type { LoginPageProps } from "../types";

const formAttributes = { "data-login-form": "" };

export default function Login({
  auth_type,
  urls,
  strings,
  status,
  can_reset_password,
  can_register,
  can_use_passkeys,
  alternate_registration_url,
}: LoginPageProps) {
  const page = useRef<HTMLDivElement>(null);
  const passkeyOptionsUrl = urls["passkey.login-options"];
  const passkeyUrl = urls["passkey.login"];
  const canUsePasskeys = can_use_passkeys && passkeyOptionsUrl && passkeyUrl;

  return (
    <div ref={page} className="mx-auto grid w-full max-w-sm gap-4" data-auth-page="login">
      <SignInForm
        headingLevel={1}
        username={usernameField(auth_type.username_field, can_use_passkeys)}
        labels={authLabels(strings, auth_type.username_field.type)}
        forgotPasswordHref={can_reset_password ? urls["password.request"] : undefined}
        registerHref={can_register ? urls.register : undefined}
        formProps={{
          action: urls["login.store"],
          method: "post",
          noValidate: true,
          ...formAttributes,
        }}
        status={status}
        sso={
          canUsePasskeys || auth_type.login_methods.length ? (
            <>
              {canUsePasskeys && (
                <PasskeyButton
                  mode="verify"
                  optionsUrl={passkeyOptionsUrl}
                  url={passkeyUrl}
                  label={t(strings, "log_in_with_passkey")}
                  unsupported={t(strings, "passkeys_unsupported")}
                  failed={t(strings, "passkey_login_failed")}
                  data={() => ({
                    remember: page.current?.querySelector<HTMLInputElement>('input[name="remember"]')?.checked ?? false,
                  })}
                  color="light"
                  startIcon="key"
                  className="w-full"
                />
              )}
              {auth_type.login_methods.map((method) => (
                <LinkButton
                  key={method.key}
                  href={method.url}
                  variant="outline"
                  startIcon="key"
                  className="w-full"
                  data-login-method={method.key}
                >
                  {method.label}
                </LinkButton>
              ))}
            </>
          ) : undefined
        }
      />

      {!can_register && alternate_registration_url && (
        <p className="text-center text-sm text-muted-foreground" data-alternate-registration>
          {t(strings, "alternate_registration_prompt")}{" "}
          <LinkButton href={alternate_registration_url} variant="link" className="h-auto p-0">
            {t(strings, "register_title")}
          </LinkButton>
        </p>
      )}

      <Callout appearance="bordered" tone="info" icon="info">
        {t(strings, auth_type.username_field.type === "email" ? "sign_in_help" : "sign_in_details_help")}
      </Callout>
    </div>
  );
}
