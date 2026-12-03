import { t } from "../lib/strings";
import type { VerifyEmailPageProps } from "../types";
import { Form, Icon, SubmitButton } from "@javaabu/onu";

import { AuthCard } from "../components/AuthCard";
import { StatusAlert } from "../components/StatusAlert";
import { submitAuth } from "../lib/submitAuth";

export default function VerifyEmail({ urls, strings, status, email }: VerifyEmailPageProps) {
  return (
    <AuthCard
      title={t(strings, "verify_email_title")}
      description={t(strings, "verify_email_help", { email: `\u2066${email}\u2069` })}
      page="verify-email"
      media={
        <div className="grid size-14 place-items-center rounded-full bg-primary/10 text-primary">
          <Icon name="mail" className="size-7" />
        </div>
      }
    >
      <div className="grid gap-2 px-(--card-spacing)">
        <StatusAlert status={status} authCard />
        <Form onSubmit={() => submitAuth(urls["verification.send"], {})}>
          <SubmitButton size="lg" className="w-full touch:min-h-11">
            {t(strings, "resend_verification")}
          </SubmitButton>
        </Form>
        <Form onSubmit={() => submitAuth(urls.logout, {})}>
          <SubmitButton variant="outline" size="lg" className="w-full touch:min-h-11">
            {t(strings, "log_out")}
          </SubmitButton>
        </Form>
      </div>
    </AuthCard>
  );
}
