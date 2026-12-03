@php($class = config('forms.framework') === 'onu' ? app(\Javaabu\Forms\Frameworks\Onu::class)->classes('sign_in.link') : 'fw-medium')

<a {{ $attributes->class($class) }}>{{ $slot }}</a>
