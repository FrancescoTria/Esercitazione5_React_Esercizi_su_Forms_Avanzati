import { useForm } from "react-hook-form";

type FormData = {
  name: string;
  email: string;
  password: string;
  terms: boolean; // esercizio 1: obbligo di accettare i termini
};

export default function Register() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isValid, touchedFields },
  } = useForm<FormData>({
    mode: "onBlur",
    reValidateMode: "onChange",
    defaultValues: {
      name: "",
      email: "",
      password: "",
      terms: false,
    },
  });

  function onSubmit(data: FormData) {
    // Dati validati (incluso lo stato della checkbox) stampati in console
    console.log("Dati registrazione:", data);
    alert("Registrazione completata.");
    reset();
  }

  const emailRegister = register("email", {
    required: "L’email è obbligatoria.",
    pattern: {
      value: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i,
      message: "Inserisci un’email valida.",
    },
  });

  const passwordRegister = register("password", {
    required: "La password è obbligatoria.",
    minLength: {
      value: 6,
      message: "La password deve avere almeno 6 caratteri.",
    },
  });

  const nameRegister = register("name");

  // Esercizio 1 ripristinato: termini obbligatori
  const termsRegister = register("terms", {
    required: "Devi accettare i termini e condizioni.",
  });

  const canSubmit = isValid && !isSubmitting;

  return (
    <main style={{ maxWidth: 520, margin: "3rem auto", padding: "1rem" }}>
      <h2 style={{ color: "#ffffff", marginBottom: "1rem" }}>Registrazione</h2>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        {/* Nome (facoltativo) */}
        <div style={{ marginBottom: ".75rem" }}>
          <label
            htmlFor="name"
            style={{ color: "#ffffff", display: "block", fontWeight: 600 }}
          >
            Nome
          </label>
          <input
            id="name"
            type="text"
            {...nameRegister}
            placeholder="Il tuo nome"
            style={{ width: "100%", padding: ".5rem" }}
          />
          <small style={{ visibility: "hidden" }}>spazio</small>
        </div>

        {/* Email (obbligatoria + pattern) */}
        <div style={{ marginBottom: ".75rem" }}>
          <label
            htmlFor="email"
            style={{ color: "#ffffff", display: "block", fontWeight: 600 }}
          >
            Email
          </label>
          <input
            id="email"
            type="email"
            aria-invalid={errors.email ? "true" : "false"}
            aria-describedby="email-help"
            placeholder="nome@dominio.tld"
            style={{ width: "100%", padding: ".5rem" }}
            {...emailRegister}
          />
          <small
            id="email-help"
            style={{ color: "#b00020", display: "block", minHeight: "1.25rem" }}
          >
            {errors.email ? errors.email.message : "\u00A0"}
          </small>
        </div>

        {/* Password (obbligatoria, min 6) */}
        <div style={{ marginBottom: ".75rem" }}>
          <label
            htmlFor="password"
            style={{ color: "#ffffff", display: "block", fontWeight: 600 }}
          >
            Password
          </label>
          <input
            id="password"
            type="password"
            aria-invalid={errors.password ? "true" : "false"}
            aria-describedby="password-help"
            placeholder="Almeno 6 caratteri"
            style={{ width: "100%", padding: ".5rem" }}
            {...passwordRegister}
          />
          <small
            id="password-help"
            style={{ color: "#b00020", display: "block", minHeight: "1.25rem" }}
          >
            {errors.password ? errors.password.message : "\u00A0"}
          </small>
        </div>

        {/* Termini e condizioni (ESERCIZIO 1) */}
        <div style={{ marginBottom: ".75rem" }}>
          <label
            htmlFor="terms"
            style={{
              color: "#ffffff",
              display: "inline-flex",
              alignItems: "center",
              gap: ".5rem",
              userSelect: "none",
            }}
          >
            <input
              id="terms"
              type="checkbox"
              aria-describedby="terms-help"
              {...termsRegister}
            />
            Accetto i termini e condizioni
          </label>
          <small
            id="terms-help"
            style={{ color: "#b00020", display: "block", minHeight: "1.25rem" }}
          >
            {errors.terms ? String(errors.terms.message) : "\u00A0"}
          </small>
        </div>

        <button
          type="submit"
          disabled={!canSubmit}
          aria-disabled={!canSubmit}
          style={{
            padding: ".6rem 1rem",
            fontWeight: 700,
            borderRadius: 8,
            border: "1px solid #ccc",
            cursor: canSubmit ? "pointer" : "not-allowed",
            opacity: canSubmit ? 1 : 0.6,
          }}
        >
          Registrati
        </button>

        <div
          style={{
            color: "#ffffff",
            marginTop: ".75rem",
            fontSize: ".9rem",
            opacity: 0.8,
          }}
        >
          {touchedFields.email || touchedFields.password || touchedFields.terms
            ? "Compila i campi richiesti e accetta i termini per abilitare l’invio."
            : "\u00A0"}
        </div>
      </form>
    </main>
  );
}
