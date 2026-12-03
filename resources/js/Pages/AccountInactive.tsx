import { t } from "../lib/strings";
import type { AccountInactivePageProps } from "../types";
import { Form, Icon, LinkButton, SubmitButton } from "@javaabu/onu";

import { AuthCard } from "../components/AuthCard";
import { submitAuth } from "../lib/submitAuth";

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
        <Form onSubmit={() => submitAuth(urls.logout, {})}>
          <SubmitButton variant="outline" size="lg" className="w-full touch:min-h-11">
            {t(strings, "log_out")}
          </SubmitButton>
        </Form>
      </div>
    </AuthCard>
  );
}
