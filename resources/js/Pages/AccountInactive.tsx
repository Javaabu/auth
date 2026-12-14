import { Submit } from "@javaabu/forms";
import { Icon, LinkButton } from "@javaabu/onu";

import { AuthCard } from "../components/AuthCard";
import { AuthForm } from "../components/AuthForm";
import { t } from "../lib/strings";
import type { AccountInactivePageProps } from "../types";

export default function AccountInactive({ urls, strings, message }: AccountInactivePageProps) {
  return (
    <AuthCard
      title={t(strings, "account_inactive_title")}
      description={message}
      page="account-inactive"
      media={
        <div className="grid size-14 place-items-center rounded-full bg-warning/15 text-warning">
          <Icon name="lock" className="size-7" />
        </div>
      }
    >
      <div className="grid gap-2 px-(--card-spacing)">
        {urls["password.request"] && (
          <LinkButton href={urls["password.request"]} startIcon="key" size="lg" className="w-full touch:min-h-11">
            {t(strings, "reset_your_password")}
          </LinkButton>
        )}
        <AuthForm action={urls.logout} method="post" className="px-0">
          <Submit size="lg" className="w-full touch:min-h-11" color="outline-secondary">{t(strings, "log_out")}</Submit>
        </AuthForm>
      </div>
    </AuthCard>
  );
}
