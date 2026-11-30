import { Link } from "react-router-dom";
import { FileCheck2 } from "lucide-react";
import logoImg from "../../../public/algoworks_logo.svg";

export function LogoMark({ className = "h-9 w-9" }) {
  return (
    <img
      src={logoImg}
      alt="AlgoHire logo"
      className={`shrink-0 rounded-xl object-contain ${className}`}
    />
  );
}

export default function Logo({ to = "/" }) {
  return (
    <Link
      to={to}
      className="flex items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-4 focus-visible:ring-primary-100"
    >
      <LogoMark />
      <span className="text-[15px] font-bold text-gray-900">AlgoHire</span>
    </Link>
  );
}
