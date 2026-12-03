@extends($layout)

@section($layout_section)
    <x-auth::card :title="__('Create an account')" :description="__('Fill in your details to get started.')" data-auth-page="register">
        <x-forms::form :action="$urls['register.store']" sign-in summary novalidate>
            <x-forms::text name="name" :label="__('Full name')" required autocomplete="name" maxlength="255" dir="auto" />
            <x-forms::email :name="$auth_type['username']" :label="__('Email')" required autocomplete="email" inputmode="email" dir="ltr" />
            <x-forms::password name="password" :label="__('Password')" required autocomplete="new-password" dir="ltr" toggleable />
            <x-forms::password name="password_confirmation" :label="__('Confirm password')" required autocomplete="new-password" dir="ltr" toggleable />

            <x-forms::submit size="lg" :class="$auth_onu ? 'w-full touch:min-h-11' : 'w-100'">{{ __('Create account') }}</x-forms::submit>

            <p class="{{ $auth_onu ? 'text-center text-sm text-muted-foreground' : 'text-center small text-body-secondary mb-0' }}">
                {{ __('Already have an account?') }}
                <x-auth::link :href="$urls['login']">{{ __('Sign in') }}</x-auth::link>
            </p>
        </x-forms::form>
    </x-auth::card>
@endsection
