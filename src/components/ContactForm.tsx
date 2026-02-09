"use client";

import { useState } from "react";

interface FormState {
  status: "idle" | "submitting" | "success" | "error";
  message: string;
}

export default function ContactForm() {
  const [formState, setFormState] = useState<FormState>({
    status: "idle",
    message: "",
  });

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormState({ status: "submitting", message: "" });

    const form = e.currentTarget;
    const formData = new FormData(form);

    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const url = formData.get("url") as string;

    // Client-side validation
    if (!name.trim() || !email.trim() || !url.trim()) {
      setFormState({
        status: "error",
        message: "Prosím vyplňte všechna pole.",
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setFormState({
        status: "error",
        message: "Prosím zadejte platnou e-mailovou adresu.",
      });
      return;
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, url }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Odeslání se nezdařilo.");
      }

      setFormState({
        status: "success",
        message: "Děkujeme! Ozveme se do 24 hodin.",
      });
      form.reset();
    } catch (err) {
      setFormState({
        status: "error",
        message:
          err instanceof Error
            ? err.message
            : "Něco se pokazilo. Zkuste to prosím znovu.",
      });
    }
  }

  return (
    <section id="kontakt" className="bg-gray-50 py-16 md:py-24">
      <div className="mx-auto max-w-2xl px-4 md:px-6 lg:px-8">
        <h2 className="text-center text-2xl font-bold text-primary md:text-3xl lg:text-4xl">
          Získejte bezplatný audit vašeho e-shopu
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-base text-gray-600 md:text-lg">
          Podívám se na váš e-shop a připravím konkrétní doporučení, jak zvýšit
          obrat. Zdarma a bez závazků.
        </p>

        {formState.status === "success" ? (
          <div className="mt-10 rounded-xl bg-green-50 border border-green-200 p-8 text-center">
            <p className="text-lg font-semibold text-green-800">
              {formState.message}
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-10 space-y-5"
            noValidate
          >
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-primary"
              >
                Jméno
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                autoComplete="name"
                placeholder="Jan Novák"
                className="mt-1.5 block w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-primary placeholder:text-gray-400 focus:border-cta focus:ring-2 focus:ring-cta/20 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-primary"
              >
                E-mail
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                autoComplete="email"
                placeholder="jan@firma.cz"
                className="mt-1.5 block w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-primary placeholder:text-gray-400 focus:border-cta focus:ring-2 focus:ring-cta/20 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="url"
                className="block text-sm font-medium text-primary"
              >
                URL e-shopu
              </label>
              <input
                type="url"
                id="url"
                name="url"
                required
                autoComplete="url"
                placeholder="https://www.vas-eshop.cz"
                className="mt-1.5 block w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-primary placeholder:text-gray-400 focus:border-cta focus:ring-2 focus:ring-cta/20 focus:outline-none"
              />
            </div>

            {formState.status === "error" && (
              <p className="text-sm font-medium text-red-600">
                {formState.message}
              </p>
            )}

            <button
              type="submit"
              disabled={formState.status === "submitting"}
              className="w-full rounded-lg bg-cta px-8 py-3.5 text-base font-semibold text-white transition-colors hover:bg-cta-hover disabled:cursor-not-allowed disabled:opacity-60"
            >
              {formState.status === "submitting"
                ? "Odesílání..."
                : "Odeslat žádost o audit"}
            </button>

            <p className="text-center text-xs text-gray-500">
              Odesláním formuláře souhlasíte se zpracováním osobních údajů za
              účelem vyřízení vaší žádosti. Vaše data nebudou sdílena s třetími
              stranami.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
