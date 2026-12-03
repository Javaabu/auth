import type { AuthPageProps } from "../types";
import { ForgotPasswordForm } from "@javaabu/onu";

import { submitAuth } from "../lib/submitAuth";

export default function ForgotPassword({ auth_type, urls, status }: AuthPageProps<"password.email">) {
  return (
    <ForgotPasswordForm
      headingLevel={1}
      signInHref={urls.login}
      status={status}
      data-auth-page="forgot-password"
      formProps={{ action: urls["password.email"], method: "post", noValidate: true }}
      onSubmit={({ email }) => submitAuth(urls["password.email"], { email }, { username: auth_type.username })}
    />
  );
}
