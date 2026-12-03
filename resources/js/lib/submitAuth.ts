import { router } from "@inertiajs/react";

type AuthFields = Record<string, FormDataEntryValue | FormDataEntryValue[] | boolean>;

export function submitAuth(
  url: string,
  fields: AuthFields,
  { method = "post", username = "email" }: { method?: "post" | "put"; username?: string } = {},
) {
  const data = { ...fields };
  if (username !== "email" && "email" in data) {
    data[username] = data.email;
    delete data.email;
  }

  return new Promise<void>((resolve, reject) => {
    router.visit(url, {
      method,
      data,
      preserveState: true,
      onError: (errors) => {
        const { [username]: usernameError, ...otherErrors } = errors;
        reject({ errors: usernameError ? { ...otherErrors, email: usernameError } : errors });
      },
      onFinish: () => resolve(),
    });
  });
}
