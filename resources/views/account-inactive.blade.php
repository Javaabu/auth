@extends($layout)

@section($layout_section)
    <x-auth::card :title="__('Your account is not active')" :description="$message" data-auth-page="account-inactive">
        <x-slot:media>
            <div class="{{ $auth_onu ? 'grid size-14 place-items-center rounded-full bg-warning/15 text-warning' : 'd-inline-flex rounded-circle bg-warning-subtle p-3 text-warning-emphasis' }}">
                <x-forms::icon name="lock" class="size-7" />
            </div>
        </x-slot:media>

        <div class="{{ $auth_onu ? 'grid gap-2 px-(--card-spacing)' : 'd-grid gap-2' }}">
            @isset($urls['password.request'])
                <x-forms::link-button :url="$urls['password.request']" size="lg" :class="$auth_onu ? 'w-full touch:min-h-11' : 'w-100'">
                    <x-forms::icon name="key" />
                    {{ __('Reset your password') }}
                </x-forms::link-button>
            @endisset
            <x-forms::form :action="$urls['logout']">
                <x-forms::submit color="outline-secondary" size="lg" :class="$auth_onu ? 'w-full touch:min-h-11' : 'w-100'">{{ __('Log out') }}</x-forms::submit>
            </x-forms::form>
        </div>
    </x-auth::card>
@endsection
