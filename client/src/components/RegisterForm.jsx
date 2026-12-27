import { useState } from "react";
import { useForm } from "react-hook-form";
import api from "../api/axios.js";

const RegisterForm = () => {
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    setError: setFieldError,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: "onChange",
    defaultValues: {
      name: "",
      email: "",
      password: "",
      repeatPassword: "",
      privacyPolicyAccepted: false,
    },
  });

  const password = watch("password");

  const onSubmit = async (formdata) => {
    setError(null);
    setSuccessMessage(null);

    // Siunciame originalias UTF-8 reiksmes (lietuvisiskos ir lotyniskos raides islieka)
    const payload = {
      name: formdata.name.trim(),
      email: formdata.email.trim().toLowerCase(),
      password: formdata.password,
      repeatPassword: formdata.repeatPassword,
      privacyPolicyAccepted: Boolean(formdata.privacyPolicyAccepted),
    };

    try {
      const { data } = await api.post("/auth/register", payload);
      setSuccessMessage(data?.message || "Patikrinkite el. pasta");
      reset();
    } catch (err) {
      const status = err?.response?.status;
      const backendMessage = err?.response?.data?.message;

      if (status === 409 || status === 400) {
        setFieldError("email", {
          type: "server",
          message: backendMessage || "Sis el. pastas jau uzregistruotas",
        });
      } else {
        setError(backendMessage || err?.message || "Nepavyko uzsiregistruoti");
      }
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="">
      {error && (
        <div className="" role="alert">
          {error}
        </div>
      )}

      {successMessage && (
        <div className="" role="status">
          {successMessage}
        </div>
      )}

      <div>
        <label htmlFor="name" className="">
          Vardas
        </label>
        <input
          id="name"
          type="text"
          {...register("name", {
            required: "Vardas privalomas",
            minLength: {
              value: 2,
              message: "Vardas per trumpas",
            },
          })}
          className=""
        />
        {errors.name && <p className="">{errors.name.message}</p>}
      </div>

      <div>
        <label htmlFor="email" className="">
          El. pastas
        </label>
        <input
          id="email"
          type="email"
          {...register("email", {
            required: "El. pastas privalomas",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Neteisingas el. pasto formatas",
            },
          })}
          className=""
        />
        {errors.email && <p className="">{errors.email.message}</p>}
      </div>

      <div>
        <label htmlFor="password" className="">
          Slaptazodis
        </label>
        <input
          id="password"
          type="password"
          {...register("password", {
            required: "Slaptazodis privalomas",
            minLength: {
              value: 8,
              message: "Slaptazodis turi buti bent 8 simboliu",
            },
            validate: (val) =>
              (/[A-Z\u00C0-\u024F\u1E00-\u1EFF]/.test(val) &&
                /[a-z\u00C0-\u024F\u1E00-\u1EFF]/.test(val) &&
                /\d/.test(val)) ||
              "Slaptazodyje turi buti didzioji, mazoji raide ir skaicius",
          })}
          className=""
        />
        {errors.password && <p className="">{errors.password.message}</p>}
      </div>

      <div>
        <label htmlFor="repeatPassword" className="">
          Pakartoti slaptazodi
        </label>
        <input
          id="repeatPassword"
          type="password"
          {...register("repeatPassword", {
            required: "Pakartokite slaptazodi",
            validate: (val) => val === password || "Slaptazodziai turi sutapti",
          })}
          className=""
        />
        {errors.repeatPassword && (
          <p className="">{errors.repeatPassword.message}</p>
        )}
      </div>

      <div>
        <label className="">
          <input
            type="checkbox"
            {...register("privacyPolicyAccepted", {
              required: "Sutikti su privatumo politika",
            })}
          />
          <span>
            Sutinku su{" "}
            <a href="/privatumo-politika" className="">
              privatumo politika
            </a>
          </span>
        </label>
        {errors.privacyPolicyAccepted && (
          <p>{errors.privacyPolicyAccepted.message}</p>
        )}
      </div>

      <button type="submit" className="" disabled={isSubmitting}>
        {isSubmitting ? "Registruojama..." : "Registruotis"}
      </button>
    </form>
  );
};

export default RegisterForm;
