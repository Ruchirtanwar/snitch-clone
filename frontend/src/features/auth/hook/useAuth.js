import { register } from "../services/auth.api.js";
import { error, loading, setUser, user } from "../state/auth.slice.js";
import { useDispatch } from "react-redux";

export const useAuth = () => {
  const dispatch = useDispatch();
  async function handleRegister({
    email,
    password,
    contact,
    fullname,
    isSeller = false,
  }) {
    const data = await register({
      email,
      password,
      contact,
      fullname,
      isSeller,
    });
    dispatch(setUser(data.user));
  }
  return {
    handleRegister,
  };
};
