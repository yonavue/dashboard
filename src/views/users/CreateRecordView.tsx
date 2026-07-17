import type { ReactNode } from "react";
import { ArrowLeft, FilePlus2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCreateRecordController } from "@/controllers/users/useCreateRecordController";
import { cn } from "@/lib/utils";
import { createRecordFieldNames } from "@/models/users/create-record.types";

function CreateRecordView() {
  const {
    register,
    onSubmit,
    // createdRecord,
    submitError,
    statusOptions,
    goToRecords,
    // goToCreatedRecordDetail,
    formState: { errors, isSubmitting, isValid },
  } = useCreateRecordController();

  return (
    <main className="space-y-8 p-6">
      <div className="mx-auto flex w-full max-w-4xl flex-wrap items-center gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={goToRecords}
          className="rounded-2xl"
        >
          <ArrowLeft />
          Volver a registros
        </Button>
      </div>

      <section className="mx-auto w-full max-w-4xl space-y-6">
        {/* <header className="space-y-3">
          <span className="inline-flex rounded-full bg-primary/15 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Crear registro
          </span>
          <div className="space-y-2">
            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Nuevo registro
            </h1>
            <p className="max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base">
              Completa la informacion principal del registro. El formulario queda
              centrado y con mejor jerarquia visual para facilitar la captura.
            </p>
          </div>
        </header> */}

        <div className="space-y-6">
          <form
            onSubmit={onSubmit}
            className="grid gap-5 rounded-[32px] border border-border bg-card/70 p-6 shadow-xs backdrop-blur-sm sm:p-8"
          >
            <div className="grid gap-4 md:grid-cols-2">
              <FieldBlock label="Nombre" error={errors.nombre?.message}>
                <Input
                  className="h-11 rounded-2xl bg-background"
                  placeholder="Nombre completo"
                  {...register(createRecordFieldNames.nombre)}
                />
              </FieldBlock>

              <FieldBlock label="Documento" error={errors.documento?.message}>
                <Input
                  className="h-11 rounded-2xl bg-background"
                  placeholder="Numero de documento"
                  {...register(createRecordFieldNames.documento)}
                />
              </FieldBlock>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <FieldBlock label="Correo" error={errors.correo?.message}>
                <Input
                  type="email"
                  className="h-11 rounded-2xl bg-background"
                  placeholder="correo@empresa.com"
                  {...register(createRecordFieldNames.correo)}
                />
              </FieldBlock>

              <FieldBlock label="Telefono" error={errors.telefono?.message}>
                <Input
                  className="h-11 rounded-2xl bg-background"
                  placeholder="+57 300 000 0000"
                  {...register(createRecordFieldNames.telefono)}
                />
              </FieldBlock>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <FieldBlock label="Empresa" error={errors.empresa?.message}>
                <Input
                  className="h-11 rounded-2xl bg-background"
                  placeholder="Empresa o cuenta"
                  {...register(createRecordFieldNames.empresa)}
                />
              </FieldBlock>

              <FieldBlock label="Estado" error={errors.estado?.message}>
                <select
                  className={cn(
                    "flex h-11 w-full rounded-2xl border border-input bg-background px-3 py-2 text-sm text-foreground outline-none transition-[color,box-shadow]",
                    "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
                  )}
                  {...register(createRecordFieldNames.estado)}
                >
                  {statusOptions.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </FieldBlock>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <FieldBlock
                label="Contacto Responsable"
                error={errors.contactoResponsable?.message}
              >
                <Input
                  className="h-11 rounded-2xl bg-background"
                  placeholder="Nombre del responsable"
                  {...register(createRecordFieldNames.contactoResponsable)}
                />
              </FieldBlock>

              <FieldBlock label="Cargo" error={errors.cargoContacto?.message}>
                <Input
                  className="h-11 rounded-2xl bg-background"
                  placeholder="Cargo del responsable"
                  {...register(createRecordFieldNames.cargoContacto)}
                />
              </FieldBlock>
            </div>

            <FieldBlock label="Direccion" error={errors.direccion?.message}>
              <Input
                className="h-11 rounded-2xl bg-background"
                placeholder="Direccion del cliente"
                {...register(createRecordFieldNames.direccion)}
              />
            </FieldBlock>

            <FieldBlock
              label="Observaciones"
              error={errors.observaciones?.message}
            >
              <textarea
                className={cn(
                  "min-h-32 w-full rounded-2xl border border-input bg-background px-3 py-3 text-sm text-foreground outline-none transition-[color,box-shadow]",
                  "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
                )}
                placeholder="Describe el contexto comercial o administrativo del registro"
                {...register(createRecordFieldNames.observaciones)}
              />
            </FieldBlock>

            {submitError ? (
              <div className="rounded-2xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
                {submitError}
              </div>
            ) : null}

            <Button
              className="mt-2 h-11 rounded-2xl"
              disabled={isSubmitting}
              type="submit"
            >
              <FilePlus2 />
              {isSubmitting ? "Creando registro..." : "Crear registro"}
            </Button>

            <p className="text-sm text-muted-foreground">
              Estado del formulario:{" "}
              {isValid ? "valido" : "pendiente de validar"}
            </p>
          </form>
        </div>
      </section>
    </main>
  );
}

type FieldBlockProps = {
  label: string;
  error?: string;
  children: ReactNode;
};

function FieldBlock({ label, error, children }: FieldBlockProps) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-medium text-foreground">{label}</span>
      {children}
      {error ? <span className="text-sm text-destructive">{error}</span> : null}
    </label>
  );
}

export default CreateRecordView;
