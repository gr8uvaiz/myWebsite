import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="wrap">
      <span>© {new Date().getFullYear()} Mohammad Uvaiz · India</span>
      <a href="#home">
        Back to top <ArrowUp size={15} />
      </a>
    </footer>
  );
}
