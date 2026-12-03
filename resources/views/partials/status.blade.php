@php($status_message = $status ?? session('status'))
@if($status_message)
    @if(($auth_card ?? false) && config('forms.framework') === 'onu')
        <p role="status" class="flex items-start gap-2 rounded-lg border border-success/30 bg-success/10 p-3 text-sm text-foreground" data-auth-status>
            <x-forms::icon name="circle-check" class="mt-0.5 size-4 shrink-0 text-success" />
            <span>{{ $status_message }}</span>
        </p>
    @else
        <x-forms::alert type="success" data-auth-status>{{ $status_message }}</x-forms::alert>
    @endif
@endif
