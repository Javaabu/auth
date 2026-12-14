@extends($layout)

@section($layout_section)
    <x-auth::card :title="__('Forgot your password?')" :description="$auth_type['username_field']['type'] === 'email' ? __('Enter your email and we’ll send you a link to reset your password.') : __('Enter your account details and we’ll email you a password reset link.')" data-auth-page="forgot-password">
        <x-forms::form :action="$urls['password.email']" sign-in summary novalidate>
            @include('auth::partials.status', ['auth_card' => true])

            @include('auth::partials.username')

            <x-forms::submit size="lg" :class="$auth_onu ? 'w-full touch:min-h-11' : 'w-100'">{{ __('Email reset link') }}</x-forms::submit>

            <p class="{{ $auth_onu ? 'text-center text-sm' : 'text-center small mb-0' }}">
                <x-auth::link :href="$urls['login']">{{ __('Back to sign in') }}</x-auth::link>
            </p>
        </x-forms::form>
    </x-auth::card>
@endsection
