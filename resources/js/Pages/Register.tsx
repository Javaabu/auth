import { RegisterForm } from "@javaabu/forms/onu";

import { authLabels, usernameField } from "../lib/authFields";
import type { AuthPageProps } from "../types";

export default function Register({ auth_type, urls, strings }: AuthPageProps<"register.store">) {
  return (
    <RegisterForm
      headingLevel={1}
      username={usernameField(auth_type.username_field)}
      labels={authLabels(strings, auth_type.username_field.type)}
      signInHref={urls.login}
      data-auth-page="register"
      formProps={{ action: urls["register.store"], method: "post", noValidate: true }}
    />
  );
}
