import PublicNavbar from "./Navbar/PublicNavbar";
import PrivateNavbar from "./Navbar/PrivateNavbar";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <header className="h-20 border-b border-slate-200 bg-[#FAFAFB]" aria-hidden="true" />
    );
  }

  return isAuthenticated ? <PrivateNavbar /> : <PublicNavbar />;
}