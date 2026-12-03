import { Card } from "@javaabu/onu";
import { useId, type ReactNode } from "react";

export interface AuthCardProps {
  page: string;
  title: ReactNode;
  description?: ReactNode;
  media?: ReactNode;
  children: ReactNode;
}

export function AuthCard({ page, title, description, media, children }: AuthCardProps) {
  const titleId = useId();

  return (
    <Card
      asChild
      width="sm"
      centered
      headingLevel={1}
      title={<span id={titleId}>{title}</span>}
      description={description}
      media={media}
      className="@container/auth"
    >
      <section aria-labelledby={titleId} data-auth-page={page}>
        {children}
      </section>
    </Card>
  );
}
