@extends($layout)

@section($layout_section)
    @php($classes = $auth_onu ? app(\Javaabu\Forms\Frameworks\Onu::class) : null)
    @php($registration_url = $can_register ? $urls['register'] : ($alternate_registration_url ?? null))

    <div class="{{ $auth_onu ? 'mx-auto grid w-full max-w-sm gap-4' : 'd-grid gap-3' }}" data-auth-page="login">
        <x-auth::card :title="__('Sign in')" :description="__('Enter your email and password to sign in.')">
            <x-forms::form :action="$urls['login.store']" sign-in summary data-login-form novalidate>
                @include('auth::partials.status', ['auth_card' => true])

                <x-forms::email
                    :name="$auth_type['username']"
                    :label="__('Email')"
                    required
                    :autocomplete="$can_use_passkeys ? 'username webauthn' : 'username'"
                    inputmode="email"
                    dir="ltr" />

                <x-forms::password
                    name="password"
                    :label="__('Password')"
                    required
                    autocomplete="current-password"
                    dir="ltr"
                    toggleable>
                    @if($can_reset_password)
                        <x-slot:labelAside>
                            <x-auth::link :href="$urls['password.request']">{{ __('Forgot password?') }}</x-auth::link>
                        </x-slot:labelAside>
                    @endif
                </x-forms::password>

                <x-forms::checkbox name="remember" :label="__('Remember me')" value="1" :model="false" />

                <x-forms::submit size="lg" :class="$auth_onu ? 'w-full touch:min-h-11' : 'w-100'">{{ __('Sign in') }}</x-forms::submit>

                @if($can_use_passkeys || $auth_type['login_methods'])
                    @if($auth_onu)
                        <div class="{{ $classes->classes('sign_in.divider') }}" data-slot="divider" data-orientation="horizontal" data-align="center">
                            <span class="{{ $classes->classes('sign_in.separator') }}" data-slot="separator" data-orientation="horizontal" aria-hidden="true"></span>
                            <span class="{{ $classes->classes('sign_in.divider-label') }}">{{ __('or') }}</span>
                            <span class="{{ $classes->classes('sign_in.separator') }}" data-slot="separator" data-orientation="horizontal" aria-hidden="true"></span>
                        </div>
                    @else
                        <p class="text-center text-body-secondary mb-0">{{ __('or') }}</p>
                    @endif
                    <div class="{{ $auth_onu ? $classes->classes('sign_in.auth-sso') : 'd-grid gap-2' }}" data-slot="auth-sso">
                        @if($can_use_passkeys)
                            @include('auth::partials.passkey-login')
                        @endif

                        @foreach($auth_type['login_methods'] as $method)
                            <x-forms::link-button :url="$method['url']" color="outline-secondary" :class="$auth_onu ? 'w-full' : 'w-100'" data-login-method="{{ $method['key'] }}">
                                <x-forms::icon name="key" />
                                {{ $method['label'] }}
                            </x-forms::link-button>
                        @endforeach
                    </div>
                @endif

                @if($registration_url)
                    <p class="{{ $auth_onu ? 'text-center text-sm text-muted-foreground' : 'text-center small text-body-secondary mb-0' }}">
                        {{ $can_register ? __("Don't have an account?") : __('Need a public account?') }}
                        <x-auth::link :href="$registration_url">{{ __('Create an account') }}</x-auth::link>
                    </p>
                @endif
            </x-forms::form>
        </x-auth::card>

        @if($auth_onu)
            <div class="{{ $classes->classes('sign_in.notice.callout') }}" role="note" data-slot="callout" data-tone="info" data-appearance="bordered">
                <x-forms::icon name="info" />
                <div class="{{ $classes->classes('sign_in.notice.description') }}">
                    {{ __('If you can’t sign in, check your email address first. If the problem persists, contact your administrator.') }}
                </div>
            </div>
        @endif
    </div>
@endsection
