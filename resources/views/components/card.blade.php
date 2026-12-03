@props(['title', 'description' => null])

@if(config('forms.framework') === 'onu')
@php($styles = app(\Javaabu\Forms\Frameworks\Onu::class))
<section {{ $attributes->class($styles->classes('sign_in.card')) }} data-slot="card" data-size="default" data-variant="default" aria-labelledby="auth-card-title">
    <div class="{{ $styles->classes('sign_in.card-header') }}" data-slot="card-header">
        @isset($media)
            <div class="mb-2" data-slot="card-media">{{ $media }}</div>
        @endisset
        <h1 class="{{ $styles->classes('sign_in.card-title') }}" data-slot="card-title"><span id="auth-card-title">{{ $title }}</span></h1>
        @if($description)
            <p class="{{ $styles->classes('sign_in.card-description') }}" data-slot="card-description">{{ $description }}</p>
        @endif
    </div>

    {{ $slot }}
</section>
@else
    <x-forms::card :attributes="$attributes" class="mx-auto">
        <div class="text-center mb-4">
            @isset($media)
                <div class="mb-2">{{ $media }}</div>
            @endisset
            <h1 class="h4">{{ $title }}</h1>
            @if($description)
                <p class="text-body-secondary mb-0">{{ $description }}</p>
            @endif
        </div>
        {{ $slot }}
    </x-forms::card>
@endif
