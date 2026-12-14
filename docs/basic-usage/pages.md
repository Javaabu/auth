---
title: Pages (Blade and React)
sidebar_position: 13
---

Every page ships twice: Blade with [javaabu/forms](https://github.com/Javaabu/forms) components, and Inertia React with [@javaabu/forms](https://github.com/Javaabu/react-forms) and [@javaabu/onu](https://www.npmjs.com/package/@javaabu/onu). Both get the same data and behave the same.

The standalone auth pages share Onu's centered cards, fields and actions. Blade uses the configured `forms.framework`; Bootstrap 6 apps get Bootstrap cards and controls from the same templates. The app provides its outer layout, logo, and theme settings.

```php
'views' => env('AUTH_VIEWS', 'blade'), // or 'inertia'; a user type can choose its own with 'views'
```

| Page | Blade view | Inertia page |
| --- | --- | --- |
| Log in | `auth::login` | `auth::Login` |
| Register | `auth::register` | `auth::Register` |
| Forgot password | `auth::forgot-password` | `auth::ForgotPassword` |
| Reset password | `auth::reset-password` | `auth::ResetPassword` |
| Verify email | `auth::verify-email` | `auth::VerifyEmail` |
| Confirm password | `auth::confirm-password` | `auth::ConfirmPassword` |
| Two-factor challenge | `auth::two-factor-challenge` | `auth::TwoFactorChallenge` |
| Account not active | `auth::account-inactive` | `auth::AccountInactive` |
| Required new password | `auth::update-required-password` | `auth::UpdateRequiredPassword` |
| Profile | `auth::settings.profile` | `auth::Settings/Profile` |
| Security | `auth::settings.security` | `auth::Settings/Security` |

# Props

Every page gets:

| Prop | What |
| --- | --- |
| `auth_type` | `{name, features, two_factor, username, username_field, login_methods}` |
| `urls` | The type's route URLs by name without the prefix: `urls['login.store']`, `urls['profile.edit']`, `urls.home` |
| `account_links` | The account navigation: `[{key, label, url, active}]` for Profile, Security and links packages added (see [For package authors](../advanced-usage/for-package-authors.md#account-navigation-links)) |
| `status` | The flashed status message, if any |
| `strings` | React only: the translated strings, keyed as in `Javaabu\Auth\Support\Strings` |

and its own: `can_reset_password`, `can_register`, `can_use_passkeys` and `alternate_registration_url` (login), `token` and `email` (reset), `email` (verify), `message` (inactive), `profile`, `must_verify_email` and `can_delete_account` (profile), `two_factor`, `passkeys`, `sessions`, `api_tokens` and `plain_text_token` (security; a section is `null` when the type doesn't have it). The TypeScript types are in `@javaabu/auth` (`LoginPageProps`, `SecurityPageProps`, …).

Blade and React use `auth_type.username_field` on login, registration, forgot password, reset password and profile. Its `name` matches `auth_type.username` for submission and errors. For a [configured phone username](./user-types.md#username-field), the English response includes

```json
{"name":"phone","label":"Phone number","type":"tel","autocomplete":"tel","inputmode":"tel","dir":"ltr"}
```

Email and telephone inputs use their input type for autocomplete and input mode, with left-to-right text. Text inputs use `autocomplete="username"`, `inputmode="text"` and `dir="auto"`. Passkey-enabled login uses `autocomplete="username webauthn"`.

To point the admin sign-in page at public registration, set `'registration_links' => ['admin' => 'user']` in `config/javaabu-auth.php`. The target must have registration enabled and its route registered. A type's own registration takes precedence.

# Blade

The guest pages extend `javaabu-auth.layouts.auth`, the profile and security pages `javaabu-auth.layouts.account`, filling `javaabu-auth.layout_section`. A user type can set its own `layouts`. The pages load their scripts through javaabu/manifest (`auth::passkeys`, `auth::auth`), so the layout needs `@manifestStyles` and `@manifestScripts`, or manifest's auto-injection.

```blade
{{-- resources/views/layouts/guest.blade.php --}}
<!DOCTYPE html>
<html lang="{{ app()->getLocale() }}" dir="{{ app()->getLocale() === 'dv' ? 'rtl' : 'ltr' }}">
<head>
    <meta name="csrf-token" content="{{ csrf_token() }}">
    @manifestStyles
</head>
<body>
    @yield('content')
    @manifestScripts
</body>
</html>
```

Override a view with `php artisan vendor:publish --tag=auth-views`, then edit `resources/views/vendor/auth/…`.

The package's default Blade layouts also serve apps that haven't provided their own. The account layout includes the account navigation partial, and the security page includes each section when the user type enables it. For a package update to take effect in an app that has published a view, remove that app's copy.

# Inertia React

Install the Inertia adapter and the npm packages. Blade-only apps skip these; `manifest:check` checks them once `@inertiajs/react` is in `package.json` (or with `--scope=pages`):

```bash
composer require inertiajs/inertia-laravel
npm install @javaabu/forms@github:Javaabu/react-forms#next-gen @javaabu/onu @inertiajs/react react react-dom
php artisan manifest:check
```

Resolve package pages with javaabu/manifest, and submit forms as Inertia visits. @javaabu/forms submits the forms and keeps their validation errors and processing state; Onu displays them:

```tsx
// resources/js/app.tsx
import { createInertiaApp, Link } from "@inertiajs/react";
import { FormsProvider, mergeAdapters } from "@javaabu/forms";
import { inertia, inertiaLinks } from "@javaabu/forms/inertia";
import { onu } from "@javaabu/forms/onu";
import { resolvePage } from "@javaabu/manifest/inertia";
import { OnuProvider } from "@javaabu/onu";
import { createRoot } from "react-dom/client";

createInertiaApp({
  resolve: (name) => resolvePage(name, import.meta.glob("./pages/**/*.tsx")),
  setup({ el, App, props }) {
    createRoot(el).render(
      <OnuProvider linkComponent={Link}>
        <FormsProvider ui={mergeAdapters(onu, inertiaLinks)} router={inertia}>
          <App {...props} />
        </FormsProvider>
      </OnuProvider>,
    );
  },
});
```

The React sign-in, registration and password reset forms use the page’s translated `strings` for their headings, labels, links and actions. To customize the wording, override the English keys from `Javaabu\Auth\Support\Strings` in your app’s locale JSON file.

These forms submit the input under `auth_type.username` and show validation errors for that same column. The reset page still receives its prefilled value in the `email` prop and locks the field when that value is present.

The other standalone React pages use the same `FormsProvider` for field errors and submit progress. Keep the Onu adapter enabled for the card controls.

The pages render their content only; wrap them in your layout with Inertia's persistent layouts, for example in `resolve`:

```tsx
resolve: async (name) => {
  const page = await resolvePage<any>(name, import.meta.glob("./pages/**/*.tsx"));

  if (name.startsWith("auth::Settings/")) {
    page.default.layout ??= (children) => <AppLayout>{children}</AppLayout>;
  }

  return page;
},
```

Override a page with `php artisan manifest:override auth js/Pages/Login.tsx`. `AccountLayout` takes the `account_links` prop as `links`. The components the pages use are exported from `@javaabu/auth` for building your own: `AuthCard`, `AccountLayout`, `StatusAlert`, `PasskeyButton`, `TwoFactorSettings`, `PasskeysSettings`, `SessionsSettings`, `ApiTokensSettings`, `t()`, and the WebAuthn functions.

# Forms and stencil

The auth forms have five fields at most, so they're written directly with the form components rather than defined with javaabu/stencil.

# Dhivehi and right to left

Every string is translated (`lang/dv.json`), the pages use logical utilities only (`ms-`, `text-start`), email, password and code inputs are `dir="ltr"`, and name inputs are `dir="auto"`. See [Dhivehi and translations](../advanced-usage/translations.md).
