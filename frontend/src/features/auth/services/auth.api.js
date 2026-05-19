import axios from "axios";

const authAPiInstance = axios.create({
  baseURL: "http://localhost:3000/api/auth",
});

export async function register({ email, password, contact, fullname,isSeller }) {
  try {
    const response = await authAPiInstance.post("/register", {
      email,
      password,
      contact,
      fullname,
      isSeller,
    });
    return response.data;
  } catch (error) {
    console.log(error);
    return error.response.data;
  }
}

export async function login({email,password}){


  try {
    const response = await authAPiInstance.post("/login",{
      email,
      password,
    })
    return response.data;
  } catch (error) {
    console.log(error);
    return error.response.data;
  }

}
