import { useEffect, useState } from "react";
import Dashboard from "./Dashboard";
import Login from "./Login";

const Authenfication = () => {
  const [token, setToken] = useState<string | undefined>();
  const [refresh, setRefresh] = useState<boolean>(false);

  useEffect(() => {
    const logique = () => {
      const token = localStorage.getItem("token");
      if (token) {
        setToken(token);
      }
    };
    logique();
  }, [refresh]);

  return token ? (
    <Dashboard />
  ) : (
    <div className="flex flex-col justify-center items-center min-h-screen">
      <Login setRefresh={setRefresh} />{" "}
    </div>
  );
};

export default Authenfication;
