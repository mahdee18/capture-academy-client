import { useState } from "react";
import { Helmet } from "react-helmet";
import { useForm } from "react-hook-form";
import { useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import {
  FiBookOpen,
  FiImage,
  FiDollarSign,
  FiUsers,
  FiUser,
  FiMail,
  FiPlusCircle,
} from "react-icons/fi";
import useAuth from "../../../Hooks/useAuth";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";

const AddClass = () => {
  const { user } = useAuth();
  const [axiosSecure] = useAxiosSecure();
  const queryClient = useQueryClient();
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      instructor_name: user?.displayName || "",
      instructor_email: user?.email || "",
      instructor_image: user?.photoURL || "",
    },
  });

  const watchedName = watch("class_name");
  const watchedImage = watch("class_image");
  const watchedPrice = watch("price");
  const watchedSeats = watch("available_seats");

  const getSwalTheme = () => {
    const isDark = document.documentElement.classList.contains("dark");
    return {
      background: isDark ? "#0f172a" : "#ffffff",
      color: isDark ? "#f8fafc" : "#0f172a",
    };
  };

  const onSubmit = async (data) => {
    const theme = getSwalTheme();
    setSubmitting(true);

    const newClass = {
      instructor_name: user?.displayName || data.instructor_name,
      instructor_email: user?.email || data.instructor_email,
      instructor_image: data.instructor_image.trim(),
      class_name: data.class_name.trim(),
      class_image: data.class_image.trim(),
      available_seats: Number(data.available_seats),
      price: Number.parseFloat(data.price),
      feedback: [],
      class_status: "pending",
      enrolled_student: 0,
    };

    try {
      const res = await axiosSecure.post("/alldata", newClass);
      if (res.data?.insertedId || res.status === 200 || res.status === 201) {
        queryClient.invalidateQueries({ queryKey: ["classes"] });
        queryClient.invalidateQueries({ queryKey: ["my-classes"] });

        Swal.fire({
          ...theme,
          icon: "success",
          title: "Class submitted!",
          text: "Your class is now pending admin review.",
          confirmButtonColor: "#10b981",
        });
        reset({
          class_name: "",
          class_image: "",
          available_seats: "",
          price: "",
          instructor_name: user?.displayName || "",
          instructor_email: user?.email || "",
          instructor_image: user?.photoURL || "",
        });
      }
    } catch {
      Swal.fire({
        ...theme,
        icon: "error",
        title: "Could not add class",
        text: "Please check your fields and try again.",
        confirmButtonColor: "#10b981",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:bg-slate-900";

  return (
    <section className="mx-auto max-w-6xl space-y-6">
      <Helmet>
        <title>Capture Academy | Add Class</title>
      </Helmet>

      <div>
        <span className="inline-flex items-center rounded-full bg-sky-500/10 px-3 py-1 text-xs font-semibold text-sky-700 dark:text-sky-400">
          Instructor Studio
        </span>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
          Create a New Class
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Publish a new photography workshop. Once submitted, an admin will review and approve it.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Form Card */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="space-y-5 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/80 sm:p-8 lg:col-span-8"
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="add-class-name"
                className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                Class name
              </label>
              <div className="relative">
                <FiBookOpen className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="add-class-name"
                  type="text"
                  placeholder="e.g., Street Light Mastery"
                  {...register("class_name", { required: "Class name is required" })}
                  className={inputClass}
                />
              </div>
              {errors.class_name && (
                <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                  {errors.class_name.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="add-class-image"
                className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                Class cover image URL
              </label>
              <div className="relative">
                <FiImage className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="add-class-image"
                  type="url"
                  placeholder="https://images.unsplash.com/..."
                  {...register("class_image", { required: "Class image URL is required" })}
                  className={inputClass}
                />
              </div>
              {errors.class_image && (
                <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                  {errors.class_image.message}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="add-instructor-name"
                className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                Instructor name
              </label>
              <div className="relative">
                <FiUser className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="add-instructor-name"
                  type="text"
                  readOnly
                  {...register("instructor_name")}
                  className={`${inputClass} cursor-not-allowed opacity-75`}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="add-instructor-email"
                className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                Instructor email
              </label>
              <div className="relative">
                <FiMail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="add-instructor-email"
                  type="email"
                  readOnly
                  {...register("instructor_email")}
                  className={`${inputClass} cursor-not-allowed opacity-75`}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="add-seats"
                className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                Available seats
              </label>
              <div className="relative">
                <FiUsers className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="add-seats"
                  type="number"
                  min="1"
                  step="1"
                  placeholder="25"
                  {...register("available_seats", {
                    required: "Available seats required",
                    min: { value: 1, message: "Must be at least 1 seat" },
                  })}
                  className={inputClass}
                />
              </div>
              {errors.available_seats && (
                <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                  {errors.available_seats.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="add-price"
                className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                Price (USD)
              </label>
              <div className="relative">
                <FiDollarSign className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="add-price"
                  type="number"
                  min="1"
                  step="0.01"
                  placeholder="49.99"
                  {...register("price", {
                    required: "Price is required",
                    min: { value: 1, message: "Price must be at least $1" },
                  })}
                  className={inputClass}
                />
              </div>
              {errors.price && (
                <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                  {errors.price.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="add-instructor-image"
              className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              Instructor photo URL
            </label>
            <div className="relative">
              <FiImage className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="add-instructor-image"
                type="url"
                placeholder="https://example.com/your-photo.jpg"
                {...register("instructor_image", {
                  required: "Instructor photo URL is required",
                })}
                className={inputClass}
              />
            </div>
            {errors.instructor_image && (
              <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                {errors.instructor_image.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition-all hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <FiPlusCircle className="h-4 w-4" />
            {submitting ? "Submitting Class..." : "Submit Class for Review"}
          </button>
        </form>

        {/* Live Card Preview */}
        <div className="lg:col-span-4">
          <div className="sticky top-24 space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
              Live Card Preview
            </p>
            <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900/85">
              <div className="relative aspect-video bg-slate-100 dark:bg-slate-800">
                {watchedImage ? (
                  <img
                    src={watchedImage}
                    alt="Preview"
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-slate-400">
                    <FiImage className="h-8 w-8" />
                    <span className="text-xs">Cover image preview</span>
                  </div>
                )}
                <span className="absolute right-3 top-3 rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold text-white shadow">
                  ${Number(watchedPrice || 0).toFixed(2)}
                </span>
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-slate-950/70 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                  <FiUsers className="h-3 w-3" />
                  {Number(watchedSeats || 0)} seats left
                </span>
              </div>
              <div className="p-5">
                <h3 className="truncate text-base font-bold text-slate-900 dark:text-white">
                  {watchedName || "Your Class Title"}
                </h3>
                <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
                  <FiUser className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  {user?.displayName || "Instructor Name"}
                </p>
                <div className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-amber-500/15 py-2 text-xs font-semibold text-amber-700 dark:text-amber-300">
                  Status: Pending Review
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AddClass;