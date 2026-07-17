import { Search } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useRecordsTableController } from "@/controllers/users/useRecordsTableController";
import { buildRecordDetailPath, routes } from "@/routes/route-paths";
import RecordStatusToggleView from "@/views/users/RecordStatusToggleView";

function RecordsTableView() {
  const navigate = useNavigate();
  const {
    records,
    isLoading,
    loadError,
    searchTerm,
    statusFilter,
    statusOptions,
    setSearchTerm,
    handleStatusFilterChange,
  } = useRecordsTableController();

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-8">
      <header className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
        <div className="space-y-4">
          {/* <span className="inline-flex w-fit rounded-full bg-primary/15 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Registros
          </span> */}
          <h2 className="text-3xl font-semibold tracking-tight text-foreground">
            Tabla de registros
          </h2>
          {/* <p className="max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base">
            Consulta registros, aplica filtros y revisa estados con el mismo
            estilo visual de los formularios principales del proyecto.
          </p> */}
        </div>

        <div className="flex flex-col gap-3 xl:w-full xl:max-w-3xl xl:flex-row xl:items-center xl:justify-end">
          <label className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              className="h-12 rounded-2xl border-border bg-card/70 pr-4 pl-11 shadow-xs backdrop-blur-sm"
              placeholder="Buscar..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </label>

          <label className="xl:w-56">
            <select
              className="flex h-12 w-full rounded-2xl border border-border bg-card/70 px-4 py-2 text-sm text-foreground shadow-xs outline-none backdrop-blur-sm transition-[color,box-shadow] focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
              value={statusFilter}
              onChange={(event) => handleStatusFilterChange(event.target.value)}
            >
              {statusOptions.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </label>

          <Button
            type="button"
            className="h-12 rounded-2xl px-6"
            onClick={() => navigate(routes.records.root)}
          >
            Registros
          </Button>
        </div>
      </header>

      <section className="overflow-hidden rounded-[32px] border border-border bg-card/70 shadow-xs backdrop-blur-sm">
        <Table>
          <TableHeader className="bg-background/60">
            <TableRow className="hover:bg-transparent">
              <TableHead className="px-5 py-4 uppercase tracking-[0.16em] text-muted-foreground">
                Codigo
              </TableHead>
              <TableHead className="px-5 py-4 uppercase tracking-[0.16em] text-muted-foreground">
                Nombre
              </TableHead>
              <TableHead className="px-5 py-4 uppercase tracking-[0.16em] text-muted-foreground">
                Correo
              </TableHead>
              <TableHead className="px-5 py-4 uppercase tracking-[0.16em] text-muted-foreground">
                Telefono
              </TableHead>
              <TableHead className="px-5 py-4 uppercase tracking-[0.16em] text-muted-foreground">
                Estado
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow className="border-border">
                <TableCell
                  className="px-5 py-10 text-center text-sm text-muted-foreground"
                  colSpan={5}
                >
                  Cargando registros...
                </TableCell>
              </TableRow>
            ) : loadError ? (
              <TableRow className="border-border">
                <TableCell
                  className="px-5 py-10 text-center text-sm text-destructive"
                  colSpan={5}
                >
                  {loadError}
                </TableCell>
              </TableRow>
            ) : records.length > 0 ? (
              records.map((record) => (
                <TableRow
                  key={record.id}
                  className="cursor-pointer border-border text-sm transition-colors hover:bg-background/60"
                  onClick={() => navigate(buildRecordDetailPath(record.id))}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      navigate(buildRecordDetailPath(record.id));
                    }
                  }}
                  tabIndex={0}
                  aria-label={`Ver detalle de ${record.nombre}`}
                >
                  <TableCell className="px-5 py-4 font-medium text-primary">
                    {record.codigo}
                  </TableCell>
                  <TableCell className="px-5 py-4 text-foreground">
                    {record.nombre}
                  </TableCell>
                  <TableCell className="px-5 py-4 text-muted-foreground">
                    {record.correo}
                  </TableCell>
                  <TableCell className="px-5 py-4 text-muted-foreground">
                    {record.telefono}
                  </TableCell>
                  <TableCell className="px-5 py-4">
                    <RecordStatusToggleView
                      recordId={record.id}
                      initialStatus={record.estado}
                      compact
                    />
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow className="border-border">
                <TableCell
                  className="px-5 py-10 text-center text-sm text-muted-foreground"
                  colSpan={5}
                >
                  No hay registros que coincidan con los filtros actuales.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </section>
    </section>
  );
}

export default RecordsTableView;
