import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { toast } from "react-toastify";
import api from "../api/axios";

const Profile = () => {
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ["profile"],
    queryFn: async () => {
      const res = await api.get("/users/profile");
      return res.data;
    },
  });
  const uploadMutation = useMutation({
    mutationFn: async (file) => {
      const formData = new FormData();

      formData.append("avatar", file);

      const res = await api.patch("/users/avatar", formData);

      return res.data;
    },

    onSuccess: () => {
      toast.success("Avatar Updated");

      queryClient.invalidateQueries({
        queryKey: ["profile"],
      });
    },

    onError: () => {
      toast.error("Upload Failed");
    },
  });
  const deleteMutation = useMutation({
  mutationFn: async () => {
    const res = await api.delete("/users");
    return res.data;
  },
  onSuccess: () => {
    toast.success("Account Deleted");

    localStorage.removeItem("token");

    window.location.href = "/register";
  },
  onError: () => {
    toast.error("Failed to delete account");
  },
});
  if (isLoading)
    return (
      <div className="min-h-screen bg-slate-950 flex justify-center items-center text-white text-2xl">
        Loading...
      </div>
    );
  return (
    <div className="min-h-screen bg-slate-950">
      <div className="max-w-md mx-auto pt-20">
        <div className="rounded-2xl bg-slate-900 border border-slate-700 shadow-xl p-8 space-y-6">
          <img
            src={
              data.avatar ||
              "https://placehold.co/200x200?text=Avatar"
            }
            className="w-36 h-36 rounded-full object-cover mx-auto border-4 border-blue-500"
            alt=""
          />
          <div className="text-center">
            <h1 className="text-3xl font-bold text-white">
              {data.name}
            </h1>
            <p className="text-slate-400 mt-2">
              {data.email}
            </p>
          </div>
          <label className="block cursor-pointer text-center w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold">
            Upload Avatar
            <input
              hidden
              type="file"
              onChange={(e) =>
                uploadMutation.mutate(e.target.files[0])
              }
            />
          </label>
          <div className="space-y-3">
  <button
    onClick={() => {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }}
    className="w-full py-3 rounded-lg bg-slate-700 hover:bg-slate-600 text-white font-semibold"
  >
    Logout
  </button>
  <button
    onClick={() => {
      const ok = window.confirm(
        "Are you sure you want to delete your account?"
      );
      if (ok) {
        deleteMutation.mutate();
      }
    }}
    className="w-full py-3 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold"
  >
    Delete Account
  </button>
</div>
        </div>
      </div>
    </div>
  );
};

export default Profile;