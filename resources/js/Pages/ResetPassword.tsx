import type { ResetPasswordPageProps } from "../types";
import { ResetPasswordForm } from "@javaabu/onu";

import { submitAuth } from "../lib/submitAuth";

export default function ResetPassword({ auth_type, urls, token, email }: ResetPasswordPageProps) {
  return (
    <ResetPasswordForm
      headingLevel={1}
      token={token}
      emailReadOnly={email !== ""}
      defaultValues={{ email }}
      signInHref={urls.login}
      data-auth-page="reset-password"
      formProps={{ action: urls["password.update"], method: "post", noValidate: true }}
      onSubmit={({ token, email, password, password_confirmation }) =>
        submitAuth(urls["password.update"], { token, email, password, password_confirmation }, { username: auth_type.username })
      }
    />
  );
}
