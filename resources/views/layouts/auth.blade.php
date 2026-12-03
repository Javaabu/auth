{{-- The package's minimal layout for the guest pages. Point javaabu-auth.layouts.auth at your own. --}}
<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" dir="{{ in_array(app()->getLocale(), ['dv', 'ar'], true) ? 'rtl' : 'ltr' }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>{{ isset($title) ? $title . ' · ' : '' }}{{ config('app.name') }}</title>
    @manifestStyles
</head>
<body class="{{ $auth_onu ? 'min-h-svh bg-muted/40 text-foreground' : 'min-vh-100 bg-body-tertiary text-body' }}">
    <main class="{{ $auth_onu ? 'mx-auto flex min-h-svh w-full max-w-md flex-col justify-center gap-6 px-4 py-12' : 'container col-sm-8 col-md-6 col-lg-4 d-flex min-vh-100 flex-column justify-content-center gap-4 py-5' }}">
        <p class="{{ $auth_onu ? 'text-center text-lg font-semibold' : 'text-center fs-5 fw-semibold mb-0' }}">
            <a href="{{ url('/') }}">{{ config('app.name') }}</a>
        </p>

        @yield('content')
    </main>

    @manifestScripts
</body>
</html>
