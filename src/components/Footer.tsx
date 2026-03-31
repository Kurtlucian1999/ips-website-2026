import { Linkedin } from "lucide-react";
import ipsLogo from "@/assets/ips-logo.jpg";

const Footer = () => {
  return (
    <footer className="border-t border-border py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img src={ipsLogo} alt="Infinite Process Solutions" className="h-8 w-auto" />
            <span className="font-display font-semibold text-foreground">Infinite Process Solutions</span>
          </div>
          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              Tampa, USA • Pretoria, RSA • Eindhoven, NL
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              © {new Date().getFullYear()} Infinite Process Solutions. All rights reserved.
            </p>
          </div>
          <a
            href="https://www.linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
          >
            <Linkedin className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
