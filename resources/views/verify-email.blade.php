@extends($layout)

@section($layout_section)
    <x-auth::card :title="__('Verify your email address')" data-auth-page="verify-email">
        <x-slot:media>
            <div class="{{ $auth_onu ? 'grid size-14 place-items-center rounded-full bg-primary/10 text-primary' : 'd-inline-flex rounded-circle bg-primary-subtle p-3 text-primary' }}">
                <x-forms::icon name="mail" class="size-7" />
            </div>
        </x-slot:media>
        <x-slot:description>
            {{ __('We have emailed a verification link to :email. Click the link to verify your email address.', ['email' => "\u{2066}" . $email . "\u{2069}"]) }}
        </x-slot:description>

        <div class="{{ $auth_onu ? 'grid gap-2 px-(--card-spacing)' : 'd-grid gap-2' }}">
            @include('auth::partials.status', ['auth_card' => true])

            <x-forms::form :action="$urls['verification.send']">
                <x-forms::submit size="lg" :class="$auth_onu ? 'w-full touch:min-h-11' : 'w-100'">{{ __('Resend verification email') }}</x-forms::submit>
            </x-forms::form>
            <x-forms::form :action="$urls['logout']">
                <x-forms::submit color="outline-secondary" size="lg" :class="$auth_onu ? 'w-full touch:min-h-11' : 'w-100'">{{ __('Log out') }}</x-forms::submit>
            </x-forms::form>
        </div>
    </x-auth::card>
@endsection
