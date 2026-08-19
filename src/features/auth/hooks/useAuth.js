import { useContext, useEffect } from "react";
import { AuthContext } from "../auth.context";
import { login, logout, getMe, register } from "../services/auth.api";

export const useAuth = () => {
  const context = useContext(AuthContext);
  const { user, setUser, loading, setLoading } = context;

  const handleLogin = async ({ username, password }) => {
    setLoading(true);
    try {
      await login({ username, password });
      const data = await getMe();
      setUser(data.user);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async ({ username, email, password }) => {
    setLoading(true);
    try {
      const data = await register({ username, email, password });
      setUser(data.user);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    setLoading(true);
    try {
      const data = await logout();
      setUser(null);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
  async function getAndSetUser() {
    try {
      const data = await getMe();
      setUser(data.user);
    } catch (error) {
      if (error.response?.status !== 401) {
        console.error("Failed to get user:", error);
      }

      setUser(null);
    } finally {
      setLoading(false);
    }
  }

  getAndSetUser();
}, []);


  return {
    user,
    loading,
    handleRegister,
    handleLogin,
    handleLogout,
  };
};
