import { CheckIcon, Loader2, XIcon } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { type UsersForm, usersSchema } from "@/schemas/users-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel } from "../ui/form";
import API from "@/lib/axios";
import { useAuthStore } from "@/stores/auth-store";
import type { User } from "@/types/users";
import { useNavigate } from "react-router-dom";

interface Props {
  onCancel: () => void;
  user: User | null;
}

export const ContentUsersUpdate = ({ onCancel, user }: Props) => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const form = useForm<UsersForm>({
    resolver: zodResolver(usersSchema),
    defaultValues: {
      username: user?.username ?? "",
      email: user?.email ?? "",
    },
  });

  const onSubmit = async (values: UsersForm) => {
    setIsLoading(true);
    try {
      const res = await API.put(
        "/users/update",
        {
          username: values.username,
          email: values.email,
        },
        {
          headers: {
            Authorization: `Bearer ${useAuthStore.getState().token}`,
          },
        }
      );

      navigate("/dashboard");
      toast({
        title: "Update users successfully!",
        description: res.data.message,
        variant: "success",
      });
    } catch (error) {
      toast({
        title: "Kesalahan sistem",
        description: "Terjadi kesalahan sistem",
        variant: "error",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="w-full max-w-sm space-y-4">
            <FormField
              control={form.control}
              name="username"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Username</FormLabel>
                  <FormControl>
                    <Input id="username" placeholder="John doe" {...field} />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input
                      id="email"
                      placeholder="Johndoe@gmail.com"
                      {...field}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
          </div>

          <div className="mt-6 flex items-center gap-5">
            <Button disabled={isLoading} className="gap-2">
              {isLoading ? (
                <>
                  <Loader2 className="h-8 w-8 animate-spin" />
                  Update users...
                </>
              ) : (
                <>
                  <CheckIcon className="w-4 h-4" />
                  Save Changes
                </>
              )}
            </Button>
            <Button
              onClick={onCancel}
              type="button"
              variant="outline"
              className="gap-2"
            >
              <XIcon className="w-4 h-4" />
              Cancel
            </Button>
          </div>
        </form>
      </Form>
    </>
  );
};
