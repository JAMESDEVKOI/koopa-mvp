"use client";

import { Icons } from "@/modules/core/components/icons";
import { Button } from "@/modules/core/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/modules/core/ui/form";
import { Input } from "@/modules/core/ui/input";
import { updateProfileServerAction } from "@/modules/users/server-actions/update-profile";
import {
  updateProfileSchema,
  type UpdateProfileFormData,
} from "@/modules/users/validators/profile.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

interface ProfileFormProps {
  initialData: {
    name: string | null;
    email: string | null;
    phone?: string | null;
    avatar?: string | null;
  };
  onSuccess?: () => void;
}

export function ProfileForm({ initialData, onSuccess }: ProfileFormProps) {
  const form = useForm<UpdateProfileFormData>({
    resolver: zodResolver(updateProfileSchema),
    defaultValues: {
      name: initialData.name || "",
      email: initialData.email || "",
      phone: initialData.phone || "",
      avatar: initialData.avatar || undefined,
    },
  });

  useEffect(() => {
    form.reset({
      name: initialData.name || "",
      email: initialData.email || "",
      phone: initialData.phone || "",
      avatar: initialData.avatar || undefined,
    });
  }, [initialData, form]);

  const onSubmit = async (data: UpdateProfileFormData) => {
    try {
      const updateData: {
        name: string;
        email: string;
        phone?: string;
        avatar?: string;
      } = {
        name: data.name,
        email: data.email,
      };

      // Solo incluir phone si tiene valor
      if (data.phone && data.phone.trim() !== "") {
        updateData.phone = data.phone;
      }

      // Solo incluir avatar si tiene valor (aunque esté comentado, puede venir del initialData)
      if (data.avatar && data.avatar.trim() !== "") {
        updateData.avatar = data.avatar;
      }

      const result = await updateProfileServerAction(updateData);

      if (result.success) {
        toast.success("Perfil actualizado exitosamente");
        onSuccess?.();
        // Recargar la página para actualizar los datos
        window.location.reload();
      } else {
        toast.error(result.error || "Error al actualizar perfil");
      }
    } catch (error) {
      console.error("Error updating profile:", error);
      toast.error(
        error instanceof Error ? error.message : "Error al actualizar perfil"
      );
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nombre completo *</FormLabel>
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
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Teléfono</FormLabel>
              <FormControl>
                <Input
                  type="tel"
                  placeholder="Ingrese su teléfono"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* <FormField
          control={form.control}
          name="avatar"
          render={({ field }) => (
            <FormItem>
              <FormLabel>URL de Foto de Perfil</FormLabel>
              <FormControl>
                <Input
                  type="url"
                  placeholder="https://ejemplo.com/foto.jpg"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        /> */}

        <div className="flex justify-end space-x-2 pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => form.reset()}
            disabled={form.formState.isSubmitting}
          >
            Cancelar
          </Button>
          <Button type="submit" disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting && (
              <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />
            )}
            Guardar Cambios
          </Button>
        </div>
      </form>
    </Form>
  );
}
