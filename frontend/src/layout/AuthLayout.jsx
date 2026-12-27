import { Navigate, Outlet } from "react-router";
import { useAppContext } from "../context/AppContext";
import Loading from "../components/Loading";

const AuthLayout = () => {
  const { user, loadingUser } = useAppContext();


  if (loadingUser) return <Loading />;
  if (!user) return <Navigate to="/login" replace />;

  return <Outlet />;
};

export default AuthLayout;
