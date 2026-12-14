import { FormsProvider } from "@javaabu/forms";
import { onu } from "@javaabu/forms/onu";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ConfirmPassword from "../../resources/js/Pages/ConfirmPassword";
import ForgotPassword from "../../resources/js/Pages/ForgotPassword";
import Register from "../../resources/js/Pages/Register";
import ResetPassword from "../../resources/js/Pages/ResetPassword";
import Login from "../../resources/js/Pages/Login";
import Security from "../../resources/js/Pages/Settings/Security";
import TwoFactorChallenge from "../../resources/js/Pages/TwoFactorChallenge";
import { PasskeyButton } from "../../resources/js/components/PasskeyButton";
import { page, strings } from "./fixtures";

describe("Login", () => {
  it("renders the form, the passkey button and the links in Dhivehi", () => {
    render(<Login {...page} can_reset_password can_register can_use_passkeys />);

    expect(screen.getByRole("heading", { name: strings.sign_in })).toBeTruthy();
    expect(document.querySelector('form[action="/login"] input[name="email"]')).toBeTruthy();
    expect(document.querySelector('input[name="email"]')?.getAttribute("dir")).toBe("ltr");
    expect(screen.getByText(strings.remember_me)).toBeTruthy();
    expect(screen.getByText(strings.forgot_password_link)).toBeTruthy();
    expect(screen.getByText(strings.or)).toBeTruthy();
    expect(screen.getByText(strings.log_in_with_passkey)).toBeTruthy();
    expect(document.querySelector('a[href="/register"]')).toBeTruthy();
  });

  it("shows an error when the browser has no passkeys", () => {
    render(<Login {...page} can_reset_password={false} can_register={false} can_use_passkeys />);

    fireEvent.click(screen.getByText(strings.log_in_with_passkey));

    expect(screen.getByRole("alert").textContent).toBe(strings.passkeys_unsupported);
    expect(document.querySelector('a[href="/register"]')).toBeNull();
  });

  it("shows the alternate registration URL when the current type cannot register", () => {
    render(<Login {...page} can_reset_password={false} can_register={false} can_use_passkeys={false} alternate_registration_url="/public/register" />);

    expect(screen.getByText(strings.alternate_registration_prompt, { exact: false })).toBeTruthy();
    expect(screen.getByRole("link", { name: strings.register_title }).getAttribute("href")).toBe("/public/register");
  });

  it("renders the configured passkey button color and icon", () => {
    render(
      <PasskeyButton
        mode="verify"
        optionsUrl="/passkeys/options"
        url="/passkeys"
        label={strings.log_in_with_passkey}
        unsupported={strings.passkeys_unsupported}
        failed={strings.passkey_login_failed}
        color="light"
        startIcon="key"
      />,
    );

    const button = screen.getByRole("button", { name: strings.log_in_with_passkey });

    expect(button.getAttribute("data-color")).toBe("light");
    expect(button.querySelector('[data-icon="key"]')).toBeTruthy();
  });

  it("links to alternative login methods", () => {
    render(
      <Login
        {...page}
        auth_type={{ ...page.auth_type, login_methods: [{ key: "mobile", label: "މޮބައިލް ނަންބަރުން", url: "/login/mobile" }] }}
        can_reset_password={false}
        can_register={false}
        can_use_passkeys={false}
      />,
    );

    expect(document.querySelector('[data-login-method="mobile"]')?.getAttribute("href")).toBe("/login/mobile");
  });
});

describe("Auth forms", () => {
  const props = {
    ...page,
    auth_type: {
      ...page.auth_type,
      username: "id_card",
      username_field: { name: "id_card", label: "އައިޑީ ކާޑު ނަންބަރު", type: "text", autocomplete: "username", inputmode: "text", dir: "auto" },
    },
  } as const;

  it.each([
    ["login", <Login {...props} can_register can_reset_password can_use_passkeys={false} />, strings.sign_in_details],
    ["register", <Register {...props} />, strings.register_description],
    ["forgot", <ForgotPassword {...props} />, strings.forgot_details],
    ["reset", <ResetPassword {...props} token="token" email="" />, strings.reset_description],
  ] as const)("submits the configured column and displays its errors on %s", (_, component, description) => {
    const message = "މި ކާޑު ނަންބަރެއް ނުފެނުނު.";
    render(<FormsProvider ui={onu} errors={{ id_card: message, email: "unused" }}>{component}</FormsProvider>);

    const input = screen.getByRole<HTMLInputElement>("textbox", { name: new RegExp(props.auth_type.username_field.label) });
    expect(input.type).toBe("text");
    expect(input.dir).toBe("auto");
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(screen.getByText(message, { selector: "[data-slot=field-errors] span" })).toBeTruthy();
    expect(screen.queryByText("unused")).toBeNull();
    expect(screen.getByText(description)).toBeTruthy();

    fireEvent.change(input, { target: { value: "A123456" } });
    const data = new FormData(input.form!);
    expect(data.get("id_card")).toBe("A123456");
    expect(data.has("email")).toBe(false);
  });

  it("keeps a prefilled phone number read-only and uses the page's submit label", () => {
    render(
      <ResetPassword
        {...page}
        auth_type={{
          ...page.auth_type,
          username: "contact",
          username_field: { name: "contact", label: "ފޯނު ނަންބަރު", type: "tel", autocomplete: "tel", inputmode: "tel", dir: "ltr" },
        }}
        strings={{ ...strings, reset_password: "ޕާސްވޯޑް ސޭވްކުރޭ" }}
        token="secret"
        email="7771234"
      />,
    );

    const input = screen.getByRole<HTMLInputElement>("textbox", { name: /ފޯނު ނަންބަރު/ });
    expect(input.type).toBe("tel");
    expect(input.inputMode).toBe("tel");
    expect(input.autocomplete).toBe("tel");
    expect(input.readOnly).toBe(true);
    expect(new FormData(input.form!).get("contact")).toBe("7771234");
    expect(screen.getByRole("button", { name: "ޕާސްވޯޑް ސޭވްކުރޭ" })).toBeTruthy();
  });

  it("shows the provider's password error on the confirmation page", () => {
    const message = "ޕާސްވޯޑް ރަނގަޅެއް ނޫން.";
    render(
      <FormsProvider ui={onu} errors={{ password: message }}>
        <ConfirmPassword {...page} urls={{ ...page.urls, "password.confirm.store": "/confirm" }} can_use_passkeys={false} />
      </FormsProvider>,
    );

    expect(screen.getByText(message, { selector: "[data-slot=field-errors] span" })).toBeTruthy();
    expect(document.activeElement?.getAttribute("autocomplete")).toBe("current-password");
  });
});

describe("TwoFactorChallenge", () => {
  it("switches between the code and a recovery code", () => {
    render(<TwoFactorChallenge {...page} />);

    expect(document.querySelector('input[name="code"]')).toBeTruthy();

    fireEvent.click(screen.getByText(strings.use_recovery_code));

    expect(document.querySelector('input[name="recovery_code"]')).toBeTruthy();
    expect(document.querySelector('input[name="code"]')).toBeNull();
  });

  it("shows a challenge-wide server error when the recovery field is active", () => {
    const message = "އަލުން ސައިން އިން ކުރޭ.";

    render(
      <FormsProvider ui={onu} errors={{ code: message }}>
        <TwoFactorChallenge {...page} />
      </FormsProvider>,
    );
    fireEvent.click(screen.getByText(strings.use_recovery_code));

    expect(document.querySelector('input[name="recovery_code"]')).toBeTruthy();
    expect(screen.getByText(message, { selector: "[data-slot=field-errors] span" })).toBeTruthy();
  });
});

describe("Security", () => {
  it("shows the QR code while two-factor authentication is pending, and the passkeys", () => {
    render(
      <Security
        {...page}
        two_factor={{ enabled: false, pending: true, required: false, qr_code: "<svg data-qr></svg>", secret_key: "JBSWY3DP", recovery_codes: ["aaa-bbb"] }}
        passkeys={[{ id: 1, name: "ލެޕްޓޮޕް", authenticator: "iCloud Keychain", created_at: "1 day ago", last_used_at: null, destroy_url: "/settings/passkeys/1" }]}
        sessions={null}
        api_tokens={null}
      />,
    );

    expect(document.querySelector("[data-qr]")).toBeTruthy();
    expect(screen.getByText("JBSWY3DP")).toBeTruthy();
    expect(screen.getByText("aaa-bbb")).toBeTruthy();
    expect(screen.getByText("ލެޕްޓޮޕް")).toBeTruthy();
    expect(document.querySelector('form[action="/settings/passkeys/1"]')).toBeTruthy();
    expect(document.querySelector("[data-sessions]")).toBeNull();
  });

  it("hides turning off two-factor authentication when it is required", () => {
    render(
      <Security
        {...page}
        two_factor={{ enabled: true, pending: false, required: true, qr_code: null, secret_key: null, recovery_codes: null }}
        passkeys={null}
        sessions={[{ id: "s1", ip_address: "127.0.0.1", platform: "OS X", browser: "Safari", is_desktop: true, is_current_device: true, last_active: "now" }]}
        api_tokens={[]}
        plain_text_token="1|secret"
      />,
    );

    expect(screen.queryByText(strings.two_factor_turn_off)).toBeNull();
    expect(screen.getByText(strings.regenerate_recovery_codes)).toBeTruthy();
    expect(screen.getByText(strings.this_device, { exact: false })).toBeTruthy();
    expect(screen.getByText("1|secret")).toBeTruthy();
  });
});

describe("AccountLayout", () => {
  it("shows the account links, packages' links included, and marks the current page", () => {
    render(<Security {...page} two_factor={null} passkeys={null} sessions={null} api_tokens={null} />);

    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>("[data-account-link]"));

    expect(links.map((link) => link.dataset.accountLink)).toEqual(["profile", "security", "mobile-number"]);
    expect(links[2]?.getAttribute("href")).toBe("/settings/mobile-number");
    expect(links[1]?.getAttribute("aria-current")).toBe("page");
    expect(links[0]?.getAttribute("aria-current")).toBeNull();
  });
});

