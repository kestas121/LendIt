import axios from "axios";

// Viena axios instancija visai aplikacijai:
// - baseURL nereikia kartoti kiekviename komponente
// - withCredentials: true, kad naršyklė siųstų httpOnly "accessToken" slapuką
const api = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL}/api/v1`,
  withCredentials: true,
});

// Funkcija, kurią užregistruos UserContext (pvz. setUser(null)).
// Interceptorius yra ne React komponentas, todėl negali naudoti useContext.
let onUnauthorized = null;
export const setUnauthorizedHandler = (handler) => {
  onUnauthorized = handler;
};

// Backend'as grąžina klaidas skirtingais formatais:
// { message }, { error: "..." } arba { error: { message } }
const getErrorMessage = (error) => {
  if (error.response) {
    const data = error.response.data;
    return (
      data?.error?.message ||
      (typeof data?.error === "string" ? data.error : null) ||
      data?.message ||
      "An error occurred. Please try again."
    );
  }
  if (error.request) {
    return "No response from server. Check your internet connection.";
  }
  return "Something went wrong. Please try again.";
};

// Response interceptorius: visos klaidos apdorojamos vienoje vietoje
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Sutvarkytas pranešimas, kurį komponentai gali tiesiog parodyti
    error.message = getErrorMessage(error);

    // 401 = tokenas pasibaigė arba jo nėra -> vartotojas atjungiamas.
    // Login užklausos nekeičiam (ten 401 reiškia blogą slaptažodį).
    const url = error.config?.url || "";
    if (error.response?.status === 401 && !url.includes("/auth/login")) {
      onUnauthorized?.(); //iškviesk funkciją, jei ji egzistuoja
    }

    return Promise.reject(error);
  }
);

export default api;
