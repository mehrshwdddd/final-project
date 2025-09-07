import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useAuthStore } from "../store/useStore"
import { useNavigate } from "react-router-dom"

const schema = z.object({
  email: z.string().email("ایمیل معتبر نیست"),
  password: z.string().min(6, "حداقل ۶ کاراکتر"),
})

export default function Login() {
  const login = useAuthStore(state => state.login)
  const navigate = useNavigate()
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
  })

  const onSubmit = (data) => {
    login(data.email)
    navigate("/")
  }

  return (
    <div className="flex justify-center items-center h-screen">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white shadow p-6 rounded w-80 space-y-4"
      >
        <h2 className="text-xl font-bold text-center">ورود</h2>
        <div>
          <input
            {...register("email")}
            placeholder="ایمیل"
            className="border p-2 w-full rounded"
          />
          {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
        </div>
        <div>
          <input
            {...register("password")}
            type="password"
            placeholder="رمز عبور"
            className="border p-2 w-full rounded"
          />
          {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
        </div>
        <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded">
          ورود
        </button>
      </form>
    </div>
  )
}
