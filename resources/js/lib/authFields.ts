import type { AuthLabelKey } from "@javaabu/forms/onu";

import type { AuthStrings, AuthType } from "../types";
import { t } from "./strings";

export function usernameField(field: AuthType["username_field"], passkeys = false) {
  const { autocomplete, inputmode, ...props } = field;
  return { ...props, autoComplete: passkeys ? "username webauthn" : autocomplete, inputMode: inputmode };
}

export function authLabels(strings: AuthStrings, type: AuthType["username_field"]["type"]): Record<AuthLabelKey, string> {
  const email = type === "email";

  return {
    auth_email: t(strings, "email_label"),
    auth_password: t(strings, "password"),
    auth_name: t(strings, "full_name"),
    auth_confirmPassword: t(strings, "confirm_password"),
    auth_newPassword: t(strings, "new_password"),
    auth_remember: t(strings, "remember_me"),
    auth_forgotPassword: t(strings, "forgot_password_link"),
    auth_signInTitle: t(strings, "sign_in"),
    auth_signInDescription: t(strings, email ? "sign_in_description" : "sign_in_details"),
    auth_signIn: t(strings, "sign_in"),
    auth_or: t(strings, "or"),
    auth_noAccount: t(strings, "no_account"),
    auth_createAccount: t(strings, "register_title"),
    auth_registerTitle: t(strings, "register_title"),
    auth_registerDescription: t(strings, "register_description"),
    auth_register: t(strings, "create_account"),
    auth_acceptTerms: t(strings, "accept_terms"),
    auth_readTerms: t(strings, "read_terms"),
    auth_haveAccount: t(strings, "have_account"),
    auth_forgotTitle: t(strings, "forgot_password"),
    auth_forgotDescription: t(strings, email ? "forgot_description" : "forgot_details"),
    auth_sendResetLink: t(strings, "send_reset_link"),
    auth_backToSignIn: t(strings, "back_to_sign_in"),
    auth_resetTitle: t(strings, "reset_your_password"),
    auth_resetDescription: t(strings, "reset_description"),
    auth_resetPassword: t(strings, "reset_password"),
  };
}
