import { t } from "../lib/strings";
import type { AuthPageProps } from "../types";
import { RegisterForm } from "@javaabu/onu";

import { submitAuth } from "../lib/submitAuth";

export default function Register({ auth_type, urls, strings }: AuthPageProps<"register.store">) {
  return (
    <RegisterForm
      headingLevel={1}
      title={t(strings, "register_title")}
      signInHref={urls.login}
      data-auth-page="register"
      formProps={{ action: urls["register.store"], method: "post", noValidate: true }}
      onSubmit={({ name, email, password, password_confirmation }) =>
        submitAuth(urls["register.store"], { name, email, password, password_confirmation }, { username: auth_type.username })
      }
    />
  );
}
