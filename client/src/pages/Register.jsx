import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../api/axios";

const Register = () => {
  const navigate = useNavigate();

  const { register, handleSubmit } = useForm();

  const mutation = useMutation({
    mutationFn: (data) => api.post("/auth/register", data),
    onSuccess: (res) => {
      localStorage.setItem("token", res.data.token);
      toast.success("Account Created Successfully!");
      navigate("/profile");
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || "Registration Failed");
    },
  });

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white">
            Create Account
          </h1>
          <p className="text-slate-400 mt-2">
            Register to continue
          </p>
        </div>
        <form
          className="space-y-5"
          onSubmit={handleSubmit((data) => mutation.mutate(data))}
        >
          <input
            type="text"
            placeholder="Full Name"
            {...register("name")}
            className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="email"
            placeholder="Email Address"
            {...register("email")}
            className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="password"
            placeholder="Password"
            {...register("password")}
            className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            disabled={mutation.isPending}
            className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 transition disabled:opacity-60"
          >
            {mutation.isPending ? "Creating Account..." : "Register"}
          </button>
        </form>
        <div className="mt-6 text-center">
          <p className="text-slate-400">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-blue-400 hover:text-blue-300"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;