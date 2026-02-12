import { Logo } from "@/assets/icons";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldContent,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Lock, User, X } from "lucide-react";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { useLogin } from "../hooks/useLogin";
import { formSchema } from "../types/formSchema";

export const AuthForm = () => {
  const [visible, setVisible] = useState(false);
  const [checked, setChecked] = useState(false);

  // Mutations
  const { login, isPending } = useLogin();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      login: "",
      password: "",
    },
    mode: "onChange",
  });

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    try {
      const res = await login({
        username: data.login,
        password: data.password,
      });

      localStorage.setItem("checked", JSON.stringify(checked));

      const tokens = {
        accessToken: res.accessToken,
        refreshToken: res.refreshToken,
      };

      if (checked) {
        localStorage.setItem("tokens", JSON.stringify(tokens));
      } else {
        sessionStorage.setItem("tokens", JSON.stringify(tokens));
      }
    } catch (error) {
      toast.error("Произошла ошибка при авторизации");
    }
  };

  const onClearLogin = () => {
    form.resetField("login");
  };

  const handleCheckedChange = (checkedState: boolean | "indeterminate") => {
    setChecked(checkedState === true);
  };

  return (
    <div className="rounded-[40px] w-128.75 p-2 bg-white">
      <div className="p-12 flex justify-center flex-col items-center rounded-[40px] border">
        <Logo />
        <div className="flex justify-center flex-col items-center my-8">
          <h3 className="font-semibold text-[#232323] text-[40px]">
            Добро пожаловать!
          </h3>
          <p className="font-medium text-[18px] text-[#E0E0E0] leading-[150%]">
            Пожалуйста, авторизируйтесь
          </p>
        </div>
        <form
          id="form-rhf-demo"
          className="w-full"
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <FieldGroup>
            <Controller
              name="login"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-title">Логин</FieldLabel>
                  <InputGroup>
                    <InputGroupInput
                      {...field}
                      id="input-group-url"
                      placeholder="Введите логин"
                      disabled={isPending}
                    />
                    <InputGroupAddon>
                      <User />
                    </InputGroupAddon>
                    <InputGroupAddon align="inline-end">
                      <div onClick={onClearLogin} className="cursor-pointer">
                        <X />
                      </div>
                    </InputGroupAddon>
                  </InputGroup>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="password"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-title">Пароль</FieldLabel>
                  <InputGroup>
                    <InputGroupInput
                      {...field}
                      id="input-group-url"
                      placeholder="Введите пароль"
                      type={visible ? "text" : "password"}
                      disabled={isPending}
                    />
                    <InputGroupAddon>
                      <Lock />
                    </InputGroupAddon>
                    <InputGroupAddon align="inline-end">
                      {visible ? (
                        <EyeOff
                          onClick={() => setVisible(false)}
                          className="cursor-pointer"
                        />
                      ) : (
                        <Eye
                          onClick={() => setVisible(true)}
                          className="cursor-pointer"
                        />
                      )}
                    </InputGroupAddon>
                  </InputGroup>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>

          <FieldGroup className="my-5">
            <Field orientation="horizontal">
              <Checkbox
                id="terms-checkbox-desc"
                name="terms-checkbox-desc"
                checked={checked}
                onCheckedChange={handleCheckedChange}
              />
              <FieldContent>
                <FieldLabel
                  htmlFor="terms-checkbox-desc"
                  className="text-[#9C9C9C] text-[16px]"
                >
                  Запомнить данные
                </FieldLabel>
              </FieldContent>
            </Field>
          </FieldGroup>

          <Button
            size="lg"
            className="w-full h-13.5 bg-[#242EDB] mb-5 cursor-pointer"
            disabled={isPending}
            type="submit"
          >
            Войти
          </Button>
        </form>
        <div className="relative flex items-center w-full mb-8">
          <div className="grow border-t border-gray-300"></div>
          <span className="shrink mx-4 text-[#EBEBEB] text-[16px]">или</span>
          <div className="grow border-t border-gray-300"></div>
        </div>

        <div>
          <p className="text-[#6C6C6C] text-[18px]">
            Нет аккаунта?{" "}
            <a
              href="#"
              className="text-[#242EDB] text-[18px] border-b border-[#242EDB]"
            >
              Создать
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};
