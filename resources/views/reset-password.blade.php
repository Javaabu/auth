@extends($layout)

@section($layout_section)
    <x-auth::card :title="__('Reset your password')" :description="__('Choose a new password for your account.')" data-auth-page="reset-password">
        <x-forms::form :action="$urls['password.update']" sign-in summary novalidate>
            <x-forms::hidden name="token" :default="$token" />
            <x-forms::email :name="$auth_type['username']" :label="__('Email')" :default="$email" :readonly="$email !== ''" required autocomplete="email" inputmode="email" dir="ltr" />
            <x-forms::password name="password" :label="__('New password')" required autocomplete="new-password" dir="ltr" toggleable />
            <x-forms::password name="password_confirmation" :label="__('Confirm password')" required autocomplete="new-password" dir="ltr" toggleable />

            <x-forms::submit size="lg" :class="$auth_onu ? 'w-full touch:min-h-11' : 'w-100'">{{ __('Reset password') }}</x-forms::submit>

            <p class="{{ $auth_onu ? 'text-center text-sm' : 'text-center small mb-0' }}">
                <x-auth::link :href="$urls['login']">{{ __('Back to sign in') }}</x-auth::link>
            </p>
        </x-forms::form>
    </x-auth::card>
@endsection
