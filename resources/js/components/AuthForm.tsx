import { Form, type FormProps } from "@javaabu/forms";
import { cn } from "@javaabu/onu";

export function AuthForm({ className, ...props }: FormProps) {
  return <Form noValidate className={cn("grid gap-5 px-(--card-spacing)", className)} {...props} />;
}
