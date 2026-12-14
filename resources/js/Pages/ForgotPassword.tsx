import { ForgotPasswordForm } from "@javaabu/forms/onu";

import { authLabels, usernameField } from "../lib/authFields";
import type { AuthPageProps } from "../types";

export default function ForgotPassword({ auth_type, urls, strings, status }: AuthPageProps<"password.email">) {
  return (
    <ForgotPasswordForm
      headingLevel={1}
      username={usernameField(auth_type.username_field)}
      labels={authLabels(strings, auth_type.username_field.type)}
      signInHref={urls.login}
      status={status}
      data-auth-page="forgot-password"
      formProps={{ action: urls["password.email"], method: "post", noValidate: true }}
    />
  );
}
