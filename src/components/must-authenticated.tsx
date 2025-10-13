import { Outlet } from "react-router-dom";

function MustAuthenticated() {
  // const isAuthenticated = true;
  // if (!isAuthenticated) {
  //   return <Navigate to="/login" />;
  // }

  return <Outlet />;
}

export default MustAuthenticated;
