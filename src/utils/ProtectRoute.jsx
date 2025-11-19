import { getUser } from "../data/auth";
import { Navigate } from "react-router-dom";

export default function ProtectRoute({ children }) {
  const user = getUser();

  if (!user) {
    return <Navigate to="/" />;
  }

  return children;
}
