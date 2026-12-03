@extends($layout)

@section($layout_section)
    <x-auth::card :title="__('Forgot your password?')" :description="__('Enter your email and we’ll send you a link to reset your password.')" data-auth-page="forgot-password">
        <x-forms::form :action="$urls['password.email']" sign-in summary novalidate>
            @include('auth::partials.status', ['auth_card' => true])

            <x-forms::email :name="$auth_type['username']" :label="__('Email')" required autocomplete="email" inputmode="email" dir="ltr" />

            <x-forms::submit size="lg" :class="$auth_onu ? 'w-full touch:min-h-11' : 'w-100'">{{ __('Email reset link') }}</x-forms::submit>

            <p class="{{ $auth_onu ? 'text-center text-sm' : 'text-center small mb-0' }}">
                <x-auth::link :href="$urls['login']">{{ __('Back to sign in') }}</x-auth::link>
            </p>
        </x-forms::form>
    </x-auth::card>
@endsection
