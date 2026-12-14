<?php

namespace Javaabu\Auth\Tests\Feature;

use Illuminate\Auth\Events\Registered;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\Notification;
use Illuminate\Support\Facades\Schema;
use InvalidArgumentException;
use Javaabu\Auth\Notifications\ResetPassword;
use Javaabu\Auth\Tests\Models\Admin;
use Javaabu\Auth\Tests\Models\User;
use Javaabu\Auth\Tests\TestCase;
use Javaabu\Auth\UserType;
use Javaabu\Auth\UserTypes;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\Attributes\Test;

class UsernameFieldTest extends TestCase
{
    public static function types(): array
    {
        return [
            ['user', '', User::class, 'web', 'web_admin'],
            ['admin', '/admin', Admin::class, 'web_admin', 'web'],
        ];
    }

    #[Test]
    public function it_reads_config_without_guessing_the_input_from_phone_columns(): void
    {
        $type = UserType::fromArray('member', ['username' => 'phone']);
        $this->assertSame('text', $type->usernameInputType());
        $this->assertSame('Username', $type->usernameLabel());

        $type = UserType::fromArray('member', ['username' => ['column' => 'contact', 'label' => 'Phone number', 'type' => 'tel']]);
        $this->app->setLocale('dv');
        $this->assertSame('contact', $type->usernameColumn());
        $this->assertSame('tel', $type->usernameInputType());
        $this->assertSame('ފޯނު ނަންބަރު', $type->usernameLabel());

        $this->expectException(InvalidArgumentException::class);
        $type->username('contact', type: 'hidden');
    }

    #[Test]
    public function it_registers_a_phone_username_when_email_is_optional(): void
    {
        Event::fake([Registered::class]);
        Schema::table('users', fn (Blueprint $table) => $table->string('email')->nullable()->change());
        UserTypes::get('user')->username('phone', label: 'Phone number', type: 'tel');

        $this->post('/register', [
            'name' => 'އައިޝަތު ޒިޔާ',
            'phone' => '7771234',
            'password' => 'a-long-password',
            'password_confirmation' => 'a-long-password',
        ])->assertRedirect('/dashboard');

        $this->assertAuthenticatedAs(User::where('phone', '7771234')->firstOrFail(), 'web');
    }

    #[Test]
    #[DataProvider('types')]
    public function it_renders_the_translated_username_on_blade_pages(string $name, string $prefix, string $model, string $guard, string $other_guard): void
    {
        $this->app->setLocale('dv');
        $this->get($prefix . '/login')->assertOk()->assertSee('އީމެއިލް')->assertSee('name="email"', false)->assertSee('type="email"', false);
        $this->post($prefix . '/forgot-password', ['email' => 'invalid'])->assertSessionHasErrors('email');

        UserTypes::get($name)->username('phone', label: 'Phone number', type: 'tel');
        $pages = ['/login', '/forgot-password', '/reset-password/token'];
        if ($name === 'user') {
            $pages[] = '/register';
        }
        foreach ($pages as $page) {
            $this->get($prefix . $page)->assertOk()
                ->assertSee('ފޯނު ނަންބަރު')
                ->assertSee('name="phone"', false)
                ->assertSee('type="tel"', false)
                ->assertSee('inputmode="tel"', false)
                ->assertSee($page === '/login' ? 'autocomplete="username webauthn"' : 'autocomplete="tel"', false);
        }
        $user = $model::factory()->create(['phone' => '7771234']);
        $this->actingAs($user, $guard)->get($prefix . '/settings/profile')->assertOk()
            ->assertSee('type="tel"', false)->assertSee('value="7771234"', false);
        $this->assertGuest($other_guard);
        $this->patch($prefix . '/settings/profile', ['name' => $user->name, 'phone' => '7775678'])->assertSessionHasNoErrors();
        $this->assertSame('7775678', $user->fresh()->phone);
    }

    #[Test]
    #[DataProvider('types')]
    public function it_uses_the_phone_for_login_and_password_reset(string $name, string $prefix, string $model, string $guard, string $other_guard): void
    {
        Notification::fake();
        UserTypes::get($name)->username('phone', label: 'Phone number', type: 'tel');
        $user = $model::factory()->create(['phone' => '7771234']);
        $this->post($prefix . '/login', ['email' => $user->email, 'password' => 'password'])->assertSessionHasErrors('phone');
        $this->post($prefix . '/login', ['phone' => '7771234', 'password' => 'wrong'])->assertSessionHasErrors('phone');
        $this->assertGuest($guard);
        $this->post($prefix . '/forgot-password', ['email' => $user->email])->assertSessionHasErrors('phone');
        $this->post($prefix . '/forgot-password', ['phone' => '7770000'])->assertSessionHas('status');
        Notification::assertNothingSent();

        $this->post($prefix . '/forgot-password', ['phone' => '7771234'])->assertSessionHas('status');
        $notification = Notification::sent($user, ResetPassword::class)->sole();
        $url = $notification->toMail($user)->actionUrl;
        $this->assertStringContainsString('phone=7771234', $url);
        $this->get($url)->assertOk()->assertSee('value="7771234"', false)->assertSee('readonly');
        $this->post($prefix . '/reset-password', [
            'token' => $notification->token,
            'phone' => '7771234',
            'password' => 'new-password-123',
            'password_confirmation' => 'new-password-123',
        ])->assertSessionHasNoErrors();
        $this->post($prefix . '/login', ['phone' => '7771234', 'password' => 'new-password-123'])->assertSessionHasNoErrors();
        $this->assertAuthenticatedAs($user, $guard);
        $this->assertGuest($other_guard);
    }
}
