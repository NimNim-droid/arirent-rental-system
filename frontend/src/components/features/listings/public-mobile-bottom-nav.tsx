import { Link, useLocation, useNavigate } from "react-router";
import { Building2, Home, LayoutGrid, LogIn, Phone } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { cn } from "@/lib/cn";

/**
 * Quiet fixed mobile bottom navigation bar for public routes (/ and /properties).
 */
export function PublicMobileBottomNav() {
  const { user } = useAuth();
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();

  const portalPath = user?.role === "admin" ? "/admin/dashboard" : "/tenant/dashboard";

  const handleHomeClick = () => {
    if (pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleContactClick = () => {
    if (pathname === "/" && hash === "#contact") {
      const target = document.getElementById("contact");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    navigate("/#contact");
  };

  const isHomeActive = pathname === "/" && hash !== "#contact";
  const isPropertiesActive = pathname === "/properties";
  const isContactActive = pathname === "/" && hash === "#contact";

  const tabClass = (active: boolean) =>
    cn(
      "group relative flex flex-col items-center justify-center h-full w-full py-1 text-center transition-colors duration-150 select-none cursor-pointer active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
      active ? "text-fg" : "text-muted hover:text-fg-soft"
    );

  const pillClass = (active: boolean) =>
    cn(
      "relative flex items-center justify-center w-12 h-7 rounded-full transition-colors duration-150",
      active ? "bg-accent-soft text-accent" : "text-muted group-hover:text-fg-soft"
    );

  return (
    <nav
      aria-label="Public Mobile Navigation"
      className="fixed bottom-0 left-0 right-0 z-40 lg:hidden border-t border-edge bg-card/95 backdrop-blur-md supports-[backdrop-filter]:bg-card/90"
      style={{ paddingBottom: "max(env(safe-area-inset-bottom, 0px), 6px)" }}
    >
      <div className="grid grid-cols-4 h-14 max-w-md mx-auto items-center px-1">
        <Link
          to="/"
          onClick={handleHomeClick}
          aria-current={isHomeActive ? "page" : undefined}
          className={tabClass(isHomeActive)}
        >
          <div className={pillClass(isHomeActive)}>
            <Home
              className={cn(
                "h-[19px] w-[19px]",
                isHomeActive ? "stroke-[2]" : "stroke-[1.5]"
              )}
            />
          </div>
          <span
            className={cn(
              "text-[11px] leading-none mt-1 truncate",
              isHomeActive ? "font-semibold text-fg" : "font-medium text-muted"
            )}
          >
            Home
          </span>
        </Link>

        <Link
          to="/properties"
          aria-current={isPropertiesActive ? "page" : undefined}
          className={tabClass(isPropertiesActive)}
        >
          <div className={pillClass(isPropertiesActive)}>
            <Building2
              className={cn(
                "h-[19px] w-[19px]",
                isPropertiesActive ? "stroke-[2]" : "stroke-[1.5]"
              )}
            />
          </div>
          <span
            className={cn(
              "text-[11px] leading-none mt-1 truncate",
              isPropertiesActive ? "font-semibold text-fg" : "font-medium text-muted"
            )}
          >
            Properties
          </span>
        </Link>

        <button
          type="button"
          onClick={handleContactClick}
          aria-current={isContactActive ? "location" : undefined}
          className={tabClass(isContactActive)}
        >
          <div className={pillClass(isContactActive)}>
            <Phone
              className={cn(
                "h-[19px] w-[19px]",
                isContactActive ? "stroke-[2]" : "stroke-[1.5]"
              )}
            />
          </div>
          <span
            className={cn(
              "text-[11px] leading-none mt-1 truncate",
              isContactActive ? "font-semibold text-fg" : "font-medium text-muted"
            )}
          >
            Contact
          </span>
        </button>

        <Link to={user ? portalPath : "/login"} className={tabClass(false)}>
          <div className={pillClass(false)}>
            {user ? (
              <LayoutGrid className="h-[19px] w-[19px] stroke-[1.5]" />
            ) : (
              <LogIn className="h-[19px] w-[19px] stroke-[1.5]" />
            )}
          </div>
          <span className="text-[11px] font-medium leading-none mt-1 truncate text-muted">
            {user ? "Portal" : "Sign in"}
          </span>
        </Link>
      </div>
    </nav>
  );
}
