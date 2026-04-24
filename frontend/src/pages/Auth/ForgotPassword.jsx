import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { forgotPassword as requestPasswordReset } from "../../shared/services/authService.jsx";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState({ email: "", global: "" });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      setErrors({ email: "L'email est requis", global: "" });
      return;
    }
    if (!emailRegex.test(email.trim())) {
      setErrors({ email: "Format d'email invalide", global: "" });
      return;
    }

    setErrors({ email: "", global: "" });
    setIsLoading(true);

    try {
      await requestPasswordReset(email.trim());
      setIsSubmitted(true);
    } catch (err) {
      setErrors((prev) => ({
        ...prev,
        global:
          err.response?.data?.message ||
          "Impossible d'envoyer le lien de reinitialisation.",
      }));
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    setEmail(e.target.value);
    setErrors({ email: "", global: "" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-gray-200 to-gray-300 flex items-center justify-center p-6">
      <div className="flex max-w-4xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="w-5/12 bg-gradient-to-br from-green-500 to-green-600 text-white p-10 flex flex-col justify-center items-start relative">
          <div className="mb-6">
            <h1 className="text-4xl font-bold mb-4 leading-tight">
              Mot de passe oublie ?
            </h1>
            <p className="text-base leading-relaxed opacity-90">
              Entrez votre email pour recevoir un lien de reinitialisation.
            </p>
          </div>

          <NavLink
            to="/login"
            className="mt-6 bg-white text-green-600 font-semibold py-3 px-10 rounded-lg shadow-lg hover:bg-gray-50 transition-all"
          >
            RETOUR
          </NavLink>
        </div>

        <div className="w-7/12 p-8 flex flex-col justify-center">
          {!isSubmitted ? (
            <>
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Recuperation
              </h2>
              <p className="text-gray-600 mb-6 text-sm">
                Entrez votre adresse email et nous enverrons un lien de
                reinitialisation.
              </p>

              {errors.global && (
                <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-sm text-red-700">{errors.global}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-3">
                <div>
                  <label
                    className="block text-gray-800 text-sm font-medium mb-1"
                    htmlFor="email"
                  >
                    Adresse Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={handleChange}
                    className={`w-full px-3 py-2 bg-gray-100 text-black rounded-lg focus:outline-none focus:ring-2 placeholder-gray-400 border ${
                      errors.email
                        ? "border-red-500 focus:ring-red-400"
                        : "border-gray-200 focus:ring-green-400"
                    }`}
                    placeholder="exemple@email.com"
                    required
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg mt-3 disabled:opacity-60"
                >
                  {isLoading ? "ENVOI..." : "ENVOYER LE LIEN"}
                </button>

                <div className="text-center pt-2">
                  <NavLink
                    to="/login"
                    className="text-sm text-green-600 hover:text-green-700 font-medium"
                  >
                    Retour a la connexion
                  </NavLink>
                </div>
              </form>
            </>
          ) : (
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Email envoye
              </h2>
              <p className="text-gray-600 mb-4 text-sm">
                Si cet email existe, un lien de reinitialisation a ete envoye a:
              </p>
              <p className="font-semibold text-green-600 mb-6">{email}</p>

              <div className="space-y-3">
                <NavLink
                  to="/login"
                  className="block w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg"
                >
                  RETOUR A LA CONNEXION
                </NavLink>

                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setEmail("");
                    setErrors({ email: "", global: "" });
                  }}
                  className="block w-full bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-3 rounded-lg transition-all duration-200"
                >
                  Renvoyer l'email
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;
