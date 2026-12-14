import { Submit } from "@javaabu/forms";
import { Icon } from "@javaabu/onu";

import { AuthCard } from "../components/AuthCard";
import { AuthForm } from "../components/AuthForm";
import { StatusAlert } from "../components/StatusAlert";
import { t } from "../lib/strings";
import type { VerifyEmailPageProps } from "../types";

export default function VerifyEmail({ urls, strings, status, email }: VerifyEmailPageProps) {
  return (
    <AuthCard
      title={t(strings, "verify_email_title")}
      description={t(strings, "verify_email_help", { email: `⁦${email}⁩` })}
      page="verify-email"
      media={
        <div className="grid size-14 place-items-center rounded-full bg-primary/10 text-primary">
          <Icon name="mail" className="size-7" />
        </div>
      }
    >
      <div className="grid gap-2 px-(--card-spacing)">
        <StatusAlert status={status} authCard />
        <AuthForm action={urls["verification.send"]} method="post" className="px-0">
          <Submit size="lg" className="w-full touch:min-h-11">{t(strings, "resend_verification")}</Submit>
        </AuthForm>
        <AuthForm action={urls.logout} method="post" className="px-0">
          <Submit size="lg" className="w-full touch:min-h-11" color="outline-secondary">{t(strings, "log_out")}</Submit>
        </AuthForm>
      </div>
    </AuthCard>
  );
}
