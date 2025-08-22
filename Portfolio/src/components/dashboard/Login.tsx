import { useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

interface LoginProps {
  setRefresh: (action: boolean) => void;
}

const Login: React.FC<LoginProps> = ({ setRefresh }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const submit = async (e: any) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Veuillez remplir tout les champs !!! ");
    }

    const formData = { email: email, password };
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}auth/login`,
        {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      if (response.ok) {
        console.log("response", response);
        const data = await response.json();
        if (data.accessToken) {
          localStorage.setItem("token", data.accessToken);
          setRefresh(true);
        }
      }
    } catch {
      toast.error(
        "Oups ! Une erreur s'est produite. Veuillez réessayer plus tard."
      );
    }
  };

  return (
    <form
      className="flex flex-col gap-5 text-yellow-900 font-pokemon w-[35%]"
      onSubmit={submit}
    >
      <div className="flex flex-col">
        <label htmlFor="email" className="mb-1 font-bold text-sm text-red-600">
          Adresse Email
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="dresseur@pokemon.com"
          className="px-4 py-2 border-2 border-yellow-400 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 bg-white shadow-md transition duration-200"
        />
      </div>

      <div className="flex flex-col">
        <label
          htmlFor="password"
          className="mb-1 font-bold text-sm text-red-600"
        >
          Mot de passe
        </label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="********"
          className="px-4 py-2 border-2 border-yellow-400 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 bg-white shadow-md transition duration-200"
        />
      </div>

      <button
        type="submit"
        className="mt-2 bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-full shadow-lg transition duration-200 cursor-pointer"
      >
        🎮 Se connecter
      </button>
    </form>
  );
};

export default Login;
