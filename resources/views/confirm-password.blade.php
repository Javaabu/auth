@extends($layout)

@section($layout_section)
    <x-auth::card :title="__('Confirm your password')" :description="__('This is a secure area. Please confirm your password before continuing.')" data-auth-page="confirm-password">
        <x-forms::form :action="$urls['password.confirm.store']" sign-in summary novalidate>
            <x-forms::password name="password" :label="__('Password')" required autofocus autocomplete="current-password" dir="ltr" toggleable />

            <x-forms::submit size="lg" :class="$auth_onu ? 'w-full touch:min-h-11' : 'w-100'">{{ __('Confirm') }}</x-forms::submit>

            @if($can_use_passkeys)
                @manifestRequire('auth::passkeys')

                <div class="{{ $auth_onu ? 'flex flex-col gap-2' : 'd-grid gap-2' }}" data-passkey-confirm
                     data-options-url="{{ $urls['passkey.confirm-options'] }}"
                     data-url="{{ $urls['passkey.confirm'] }}"
                     data-unsupported="{{ __('This browser does not support passkeys.') }}"
                     data-failed="{{ __('We could not confirm with a passkey. Please try again.') }}">
                    <x-forms::button type="button" color="outline-secondary" :class="$auth_onu ? 'w-full touch:min-h-11' : 'w-100'" data-passkey-confirm-button>
                        <x-forms::icon name="key" />
                        {{ __('Confirm with a passkey') }}
                    </x-forms::button>
                    <p class="{{ $auth_onu ? 'text-sm text-destructive' : 'small text-danger mb-0' }}" role="alert" data-passkey-error hidden></p>
                </div>
            @endif
        </x-forms::form>
    </x-auth::card>
@endsection
