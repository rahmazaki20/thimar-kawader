import { useNavigate } from "react-router-dom";
import { FormProvider, useForm } from "react-hook-form";
import ReusableForm from "../../../shared/AuthForm/ReusableForm";
import FormInput from "../../../shared/AuthForm/FormInput";
import ButtonForm from "../../../shared/AuthForm/ ButtonForm";
import toast from "react-hot-toast";
import { useLogin } from "../../../services/apiAuth";
import { getValidationRules } from "../../../hooks/usevalidations";

export default function Login() {
  const { mutate: loginUser, isPending } = useLogin();
  const methods = useForm({
    defaultValues: {
      db: "kawader17",
      login: "",
      password: "",
    },
  });
  const validationRules = getValidationRules(methods.watch);
  function onSubmit(data) {
    loginUser(data, {
      onSuccess: () => {
      },
      onError: (error) => {
        toast.error(error.message || "فشل تسجيل الدخول. تأكد من صحة البيانات.");
      },
    });
  }
  return (
    <FormProvider {...methods}>
      <ReusableForm onSubmit={methods.handleSubmit(onSubmit)}>
        <FormInput name="login" type="text" rules={validationRules.email} />
        <FormInput
          name="password"
          type="password"
          rules={validationRules.password}
        />
        <ButtonForm isSubmitting={isPending} disabled={isPending}>
          {"تسجيل الدخول"}
        </ButtonForm>
      </ReusableForm>
    </FormProvider>
  );
}
