"use client";

import { Icons } from "@/modules/core/components/icons";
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
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/modules/core/ui/form";
import { Input } from "@/modules/core/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/modules/core/ui/select";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import {
  createUserServerAction,
  updateUserServerAction,
} from "../server-actions";
import {
  createUserSchema,
  updateUserSchema,
  type UserFormData,
} from "../validators/user.schema";

interface User {
  id: string;
  name: string | null;
  email: string | null;
  role: "ADMIN" | "KOOPA_SALES";
  createdAt: Date;
  updatedAt: Date;
}

interface UserDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user?: User | null;
  onSuccess: () => void;
}

export function UserDialog({
  open,
  onOpenChange,
  user,
  onSuccess,
}: UserDialogProps) {
  const isEdit = !!user;

  const form = useForm<UserFormData>({
    resolver: zodResolver(isEdit ? updateUserSchema : createUserSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      role: "KOOPA_SALES",
    },
  });

  useEffect(() => {
    form.clearErrors();

    if (user) {
      form.reset({
        name: user.name || "",
        email: user.email || "",
        password: "",
        role: user.role,
      });
    } else {
      form.reset({
        name: "",
        email: "",
        password: "",
        role: "KOOPA_SALES",
      });
    }
  }, [user, form]);

  const onSubmit = async (data: UserFormData) => {
    try {
      if (user) {
        // Actualizar usuario
        const updateData: any = {
          id: user.id,
          name: data.name,
          email: data.email,
          role: data.role,
        };

        // Solo incluir password si se proporcionó uno nuevo
        if (data.password && data.password.trim() !== "") {
          updateData.password = data.password;
        }

        const result = await updateUserServerAction(updateData);

        if (result.success) {
          toast.success("Usuario actualizado exitosamente");
          onSuccess();
          onOpenChange(false);
          form.reset();
        } else {
          toast.error(result.error || "Error al actualizar usuario");
        }
      } else {
        // Crear nuevo usuario - validar password manualmente
        if (!data.password || data.password.trim() === "") {
          form.setError("password", {
            type: "manual",
            message: "La contraseña es requerida",
          });
          return;
        }

        const result = await createUserServerAction({
          name: data.name,
          email: data.email,
          password: data.password,
          role: data.role,
        });

        if (result.success) {
          toast.success("Usuario creado exitosamente");
          onSuccess();
          onOpenChange(false);
          form.reset();
        } else {
          toast.error(result.error || "Error al crear usuario");
        }
      }
    } catch (error) {
      console.error("Error saving user:", error);
      toast.error("Error al guardar usuario");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>
            {user ? "Editar Usuario" : "Crear Nuevo Usuario"}
          </DialogTitle>
          <DialogDescription>
            {user
              ? "Actualiza la información del usuario"
              : "Completa los datos del nuevo usuario"}
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nombre *</FormLabel>
                  <FormControl>
                    <Input placeholder="Juan Pérez" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Correo Electrónico *</FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      placeholder="usuario@koopa.com"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Contraseña{" "}
                    {user ? "(dejar en blanco para mantener actual)" : "*"}
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="password"
                      placeholder={user ? "••••••••" : "Contraseña"}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="role"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Rol *</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccionar rol" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="KOOPA_SALES">Ventas</SelectItem>
                      <SelectItem value="ADMIN">Administrador</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  onOpenChange(false);
                  form.reset();
                }}
                disabled={form.formState.isSubmitting}
              >
                Cancelar
              </Button>
              <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting && (
                  <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />
                )}
                {user ? "Actualizar" : "Crear Usuario"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
