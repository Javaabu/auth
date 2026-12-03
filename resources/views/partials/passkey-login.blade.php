@manifestRequire('auth::passkeys')

@php($auth_onu = config('forms.framework') === 'onu')

<div class="{{ $auth_onu ? 'flex flex-col gap-2' : 'd-grid gap-2' }}" data-passkey-login
     data-options-url="{{ $urls['passkey.login-options'] }}"
     data-url="{{ $urls['passkey.login'] }}"
     data-unsupported="{{ __('This browser does not support passkeys.') }}"
     data-failed="{{ __('We could not log you in with a passkey. Please try again.') }}">
    <x-forms::button type="button" color="outline-secondary" :class="$auth_onu ? 'w-full' : 'w-100'" data-passkey-login-button>
        <x-forms::icon name="key" />
        {{ __('Log in with a passkey') }}
    </x-forms::button>
    <p class="{{ $auth_onu ? 'text-sm text-destructive' : 'small text-danger mb-0' }}" role="alert" data-passkey-error hidden></p>
</div>
