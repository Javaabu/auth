@extends($layout)

@section($layout_section)
    @php($recovery = request()->query('method') === 'recovery' || (! request()->has('method') && $errors->has('recovery_code')))

    <x-auth::card
        :title="__('Two-factor authentication')"
        :description="$recovery ? __('Enter one of the recovery codes you saved when you turned on two-factor sign-in.') : __('Enter the code from your authenticator app.')"
        data-auth-page="two-factor-challenge"
        data-two-factor-challenge>
        <x-slot:media>
            <div class="{{ $auth_onu ? 'grid size-12 place-items-center rounded-full bg-primary/10 text-primary' : 'd-inline-flex rounded-circle bg-primary-subtle p-3 text-primary' }}">
                <x-forms::icon :name="$recovery ? 'key' : 'lock'" class="size-6" />
            </div>
        </x-slot:media>

        <x-forms::form :action="$urls['two-factor.login.store']" sign-in summary novalidate>
            @if($recovery)
                <x-forms::text name="recovery_code" :label="__('Recovery code')" required autofocus autocomplete="off" spellcheck="false" dir="ltr" />
            @else
                <x-forms::text name="code" :label="__('Code')" required autofocus inputmode="numeric" autocomplete="one-time-code" maxlength="6" dir="ltr" />
            @endif
            @if($errors->has($recovery ? 'code' : 'recovery_code'))
                <x-forms::errors :name="$recovery ? 'code' : 'recovery_code'" />
            @endif

            <x-forms::submit size="lg" :class="$auth_onu ? 'w-full touch:min-h-11' : 'w-100'">{{ __('Continue') }}</x-forms::submit>

            <div class="{{ $auth_onu ? 'grid gap-2 border-t pt-4' : 'd-grid gap-2 border-top pt-3' }}">
                <x-forms::link-button :url="request()->fullUrlWithQuery(['method' => $recovery ? 'code' : 'recovery'])" color="link" class="touch:min-h-11">
                    <x-forms::icon :name="$recovery ? 'lock' : 'key'" />
                    {{ $recovery ? __('Use a code from your app instead') : __('Use a recovery code instead') }}
                </x-forms::link-button>
                <x-forms::link-button :url="$urls['login']" color="link" class="touch:min-h-11">
                    <x-forms::icon name="arrow-left" class="rtl:-scale-x-100" />
                    {{ __('Back to sign in') }}
                </x-forms::link-button>
            </div>
        </x-forms::form>
    </x-auth::card>
@endsection
