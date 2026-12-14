@php($field = $auth_type['username_field'])
<x-forms::input
    :name="$field['name']"
    :label="$field['label']"
    :type="$field['type']"
    :autocomplete="($can_use_passkeys ?? false) ? 'username webauthn' : $field['autocomplete']"
    :inputmode="$field['inputmode']"
    :dir="$field['dir']"
    :default="$prefill ?? null"
    :readonly="($prefill ?? '') !== ''"
    required />
