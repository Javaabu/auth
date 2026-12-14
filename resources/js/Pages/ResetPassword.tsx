import { ResetPasswordForm } from "@javaabu/forms/onu";

import { authLabels, usernameField } from "../lib/authFields";
import type { ResetPasswordPageProps } from "../types";

export default function ResetPassword({ auth_type, urls, strings, token, email }: ResetPasswordPageProps) {
  return (
    <ResetPasswordForm
      headingLevel={1}
      username={usernameField(auth_type.username_field)}
      labels={authLabels(strings, auth_type.username_field.type)}
      token={token}
      emailReadOnly={email !== ""}
      defaultValues={{ email }}
      signInHref={urls.login}
      data-auth-page="reset-password"
      formProps={{ action: urls["password.update"], method: "post", noValidate: true }}
    />
  );
}
