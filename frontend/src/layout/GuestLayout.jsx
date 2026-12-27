import React from 'react'
import { useAppContext } from '../context/AppContext';
import { Navigate, Outlet } from 'react-router';
import Loading from '../components/Loading';

const GuestLayout = () => {
   const { user, loadingUser } = useAppContext();

  if (loadingUser) return <Loading />;
  if (user) return <Navigate to="/" replace />;

  return <Outlet />;
}

export default GuestLayout
