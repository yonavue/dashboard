import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useContactFormController } from "@/controllers/users/useContactFormController";
import { cn } from "@/lib/utils";
import { contactFieldNames } from "@/models/users/contact.types";

function ContactFormView() {
  const {
    register,
    onSubmit,
    statusOptions,
    // lastSubmittedContact,
    formState: { errors, isSubmitting, isValid },
  } = useContactFormController();

  return (
    <section className="flex justify-center">
      <div className="w-full max-w-2xl space-y-6">
        <form
          className="grid gap-4 rounded-3xl border border-border bg-card/70 p-6 shadow-xs sm:p-8"
          onSubmit={onSubmit}
        >
          <FieldError label="Nombre" error={errors.nombre?.message}>
            <Input
              className="h-11 rounded-2xl border-input bg-background"
              placeholder="Nombre completo"
              {...register(contactFieldNames.nombre)}
            />
          </FieldError>

          <FieldError label="Documento" error={errors.documento?.message}>
            <Input
              className="h-11 rounded-2xl border-input bg-background"
              placeholder="Numero de documento"
              {...register(contactFieldNames.documento)}
            />
          </FieldError>

          <FieldError label="Correo" error={errors.correo?.message}>
            <Input
              className="h-11 rounded-2xl border-input bg-background"
              placeholder="correo@empresa.com"
              type="email"
              {...register(contactFieldNames.correo)}
            />
          </FieldError>

          <FieldError label="Telefono" error={errors.telefono?.message}>
            <Input
              className="h-11 rounded-2xl border-input bg-background"
              placeholder="+57 300 000 0000"
              {...register(contactFieldNames.telefono)}
            />
          </FieldError>

          <FieldError label="Estado" error={errors.estado?.message}>
            <select
              className={cn(
                "flex h-11 w-full rounded-2xl border border-input bg-background px-3 py-2 text-sm text-foreground outline-none transition-[color,box-shadow]",
                "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
              )}
              {...register(contactFieldNames.estado)}
            >
              {statusOptions.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </FieldError>

          <Button
            className="mt-2 h-11 rounded-2xl"
            disabled={isSubmitting}
            type="submit"
          >
            {isSubmitting ? "Guardando..." : "Registrar contacto"}
          </Button>

          <p className="text-sm text-muted-foreground">
            Estado del formulario: {isValid ? "valido" : "pendiente de validar"}
          </p>
        </form>
      </div>
    </section>
  );
}

type FieldErrorProps = {
  label: string;
  error?: string;
  children: ReactNode;
};

function FieldError({ label, error, children }: FieldErrorProps) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-medium text-foreground">{label}</span>
      {children}
      {error ? <span className="text-sm text-destructive">{error}</span> : null}
    </label>
  );
}

export default ContactFormView;
