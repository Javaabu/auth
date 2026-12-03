import { Alert } from "@javaabu/forms";
import { Icon } from "@javaabu/onu";

export function StatusAlert({ status, authCard = false }: { status?: string | null; authCard?: boolean }) {
  if (!status) {
    return null;
  }

  return authCard ? (
    <p
      role="status"
      className="flex items-start gap-2 rounded-lg border border-success/30 bg-success/10 p-3 text-sm text-foreground"
      data-auth-status
    >
      <Icon name="success" className="mt-0.5 size-4 shrink-0 text-success" />
      <span>{status}</span>
    </p>
  ) : (
    <Alert type="success" data-auth-status>
      {status}
    </Alert>
  );
}
