@extends($layout)

@section($layout_section)
    <x-auth::card :title="__('Choose a new password')" :description="__('You need to choose a new password before you continue.')" data-auth-page="update-required-password">
        <x-forms::form method="PUT" :action="$urls['password.required.update']" sign-in summary novalidate>
            <x-forms::password name="current_password" :label="__('Current password')" required autocomplete="current-password" dir="ltr" toggleable />
            <x-forms::password name="password" :label="__('New password')" required autocomplete="new-password" dir="ltr" toggleable />
            <x-forms::password name="password_confirmation" :label="__('Confirm password')" required autocomplete="new-password" dir="ltr" toggleable />

            <x-forms::submit size="lg" :class="$auth_onu ? 'w-full touch:min-h-11' : 'w-100'">{{ __('Save password') }}</x-forms::submit>
        </x-forms::form>
    </x-auth::card>
@endsection
