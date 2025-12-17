"use client";

import { Icons } from "@/modules/core/components/icons";
import { Badge } from "@/modules/core/ui/badge";
import { Button } from "@/modules/core/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/modules/core/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/modules/core/ui/table";
import { useState } from "react";
import toast from "react-hot-toast";
import { deleteUserServerAction } from "../server-actions";

interface User {
  id: string;
  name: string | null;
  email: string | null;
  role: "ADMIN" | "KOOPA_SALES";
  createdAt: Date;
  updatedAt: Date;
}

interface UsersTableProps {
  users: User[];
  onEdit: (user: User) => void;
  onRefresh: () => void;
  currentUserId: string;
}

const roleLabels = {
  ADMIN: "Administrador",
  KOOPA_SALES: "Ventas",
};

const roleBadgeVariant = {
  ADMIN: "default" as const,
  KOOPA_SALES: "secondary" as const,
};

export function UsersTable({
  users,
  onEdit,
  onRefresh,
  currentUserId,
}: UsersTableProps) {
  const [deleteUserId, setDeleteUserId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    if (!deleteUserId) return;

    // Validación adicional en el cliente
    if (deleteUserId === currentUserId) {
      toast.error("No puedes eliminarte a ti mismo");
      setDeleteUserId(null);
      return;
    }

    setDeleting(true);
    try {
      const result = await deleteUserServerAction(deleteUserId);

      if (result.success) {
        toast.success("Usuario eliminado exitosamente");
        onRefresh();
      } else {
        toast.error(result.error || "Error al eliminar usuario");
      }
    } catch (error) {
      console.error("Error deleting user:", error);
      toast.error("Error al eliminar usuario");
    } finally {
      setDeleting(false);
      setDeleteUserId(null);
    }
  };

  return (
    <>
      {/* Vista de tabla para desktop */}
      <div className="hidden md:block rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nombre</TableHead>
              <TableHead>Correo Electrónico</TableHead>
              <TableHead>Rol</TableHead>
              <TableHead>Fecha de Creación</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="text-center py-8 text-muted-foreground"
                >
                  No hay usuarios registrados
                </TableCell>
              </TableRow>
            ) : (
              users.map((user) => (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">
                    {user.name || "Sin nombre"}
                  </TableCell>
                  <TableCell>{user.email || "Sin email"}</TableCell>
                  <TableCell>
                    <Badge variant={roleBadgeVariant[user.role]}>
                      {roleLabels[user.role]}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {new Date(user.createdAt).toLocaleDateString("es-ES", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onEdit(user)}
                      >
                        <Icons.settings className="h-4 w-4 mr-2" />
                        Editar
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setDeleteUserId(user.id)}
                        disabled={user.id === currentUserId}
                        title={
                          user.id === currentUserId
                            ? "No puedes eliminarte a ti mismo"
                            : "Eliminar usuario"
                        }
                      >
                        <Icons.trash className="h-4 w-4 mr-2 text-destructive" />
                        Eliminar
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Vista de tarjetas para mobile */}
      <div className="md:hidden space-y-4">
        {users.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground rounded-md border">
            No hay usuarios registrados
          </div>
        ) : (
          users.map((user) => (
            <div
              key={user.id}
              className="rounded-md border p-4 space-y-3 bg-card"
            >
              <div className="flex items-start justify-between">
                <div className="space-y-1 flex-1">
                  <h3 className="font-semibold text-base">
                    {user.name || "Sin nombre"}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {user.email || "Sin email"}
                  </p>
                </div>
                <Badge variant={roleBadgeVariant[user.role]}>
                  {roleLabels[user.role]}
                </Badge>
              </div>

              <div className="text-sm text-muted-foreground">
                <span className="font-medium">Creado:</span>{" "}
                {new Date(user.createdAt).toLocaleDateString("es-ES", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </div>

              <div className="flex gap-2 pt-2 border-t">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={() => onEdit(user)}
                >
                  <Icons.settings className="h-4 w-4 mr-2" />
                  Editar
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 text-destructive hover:text-destructive"
                  onClick={() => setDeleteUserId(user.id)}
                  disabled={user.id === currentUserId}
                  title={
                    user.id === currentUserId
                      ? "No puedes eliminarte a ti mismo"
                      : "Eliminar usuario"
                  }
                >
                  <Icons.trash className="h-4 w-4 mr-2" />
                  Eliminar
                </Button>
              </div>
            </div>
          ))
        )}
      </div>

      <Dialog
        open={deleteUserId !== null}
        onOpenChange={(open) => !open && setDeleteUserId(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>¿Estás seguro?</DialogTitle>
            <DialogDescription>
              Esta acción no se puede deshacer. El usuario será eliminado
              permanentemente del sistema.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDeleteUserId(null)}
              disabled={deleting}
            >
              Cancelar
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={deleting}
            >
              {deleting && (
                <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />
              )}
              Eliminar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
