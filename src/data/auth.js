// Guarda usuario registrado
export const registerUser = (user) => {
  localStorage.setItem("user", JSON.stringify(user));
};

// Obtiene usuario actual
export const getUser = () => {
  return JSON.parse(localStorage.getItem("user"));
};

// Cierra sesión
export const logout = () => {
  localStorage.removeItem("user");
};
