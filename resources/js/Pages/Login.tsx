import { Callout, LinkButton, OnuProvider, SignInForm, type SignInValues, useOnu } from "@javaabu/onu";
import { useRef } from "react";

import { PasskeyButton } from "../components/PasskeyButton";
import { t } from "../lib/strings";
import { submitAuth } from "../lib/submitAuth";
import type { LoginPageProps } from "../types";

const formProps = { noValidate: true, "data-login-form": "" };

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
  const { locale, dir, density, labelLayout, linkComponent } = useOnu();
  const registrationUrl = can_register ? urls.register : (alternate_registration_url ?? undefined);
  const passkeyOptionsUrl = urls["passkey.login-options"];
  const passkeyUrl = urls["passkey.login"];
  const canUsePasskeys = can_use_passkeys && passkeyOptionsUrl && passkeyUrl;

  function signIn({ email, password, remember }: SignInValues) {
    return submitAuth(urls["login.store"], { email, password, remember }, { username: auth_type.username });
  }

  return (
    <div ref={page} className="mx-auto grid w-full max-w-sm gap-4" data-auth-page="login">
      <OnuProvider
        locale={locale}
        dir={dir}
        density={density}
        labelLayout={labelLayout}
        linkComponent={linkComponent}
        syncDocument={false}
        messages={{
          auth: {
            email: t(strings, "email_label"),
            noAccount: t(strings, can_register ? "no_account" : "alternate_registration_prompt"),
            createAccount: t(strings, "register_title"),
            forgotPassword: t(strings, "forgot_password_link"),
            remember: t(strings, "remember_me"),
            or: t(strings, "or"),
            password: t(strings, "password"),
          },
        }}
      >
        <SignInForm
          headingLevel={1}
          title={t(strings, "sign_in")}
          description={t(strings, "sign_in_description")}
          submitLabel={t(strings, "sign_in")}
          forgotPasswordHref={can_reset_password ? urls["password.request"] : undefined}
          registerHref={registrationUrl}
          formProps={{ ...formProps, action: urls["login.store"], method: "post" }}
          onSubmit={signIn}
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
      </OnuProvider>

      <Callout appearance="bordered" tone="info" icon="info">
        {t(strings, "sign_in_help")}
      </Callout>
    </div>
  );
}
