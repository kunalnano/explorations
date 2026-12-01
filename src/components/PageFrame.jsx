import { useEffect } from "react";
import { useTheme } from "../theme.js";
import { routeToHref, handleSpaClick, handleSkipLinkClick } from "../catalog.js";

// PageFrame
// Renders the unified Floating Squircle Command Dock across Resume, Explorations,
// Travel, and all 20 visual essays.

export default function PageFrame({
  children,
  onBack,
  backRoute = "explorations",
  onNavigate,
  currentRoute = "",
  backLabel = "Explorations",
  surface = "adaptive",
}) {
  const { theme, toggleTheme } = useTheme();
  const forceDarkCanvas = surface === "dark";
  const mobileBackLabel = backLabel === "Explorations" ? "Essays" : backLabel;

  useEffect(() => {
    const prevBody = document.body.style.background;
    const prevHtml = document.documentElement.style.background;
    if (forceDarkCanvas) {
      document.body.style.background = "#07080a";
      document.documentElement.style.background = "#07080a";
    } else {
      document.body.style.background = "";
      document.documentElement.style.background = "";
    }
    return () => {
      document.body.style.background = prevBody;
      document.documentElement.style.background = prevHtml;
    };
  }, [forceDarkCanvas]);

  return (
    <div className="page-frame-root" data-theme={forceDarkCanvas ? "dark" : undefined}>
      <a
        href="#page-content"
        onClick={(e) => handleSkipLinkClick(e, "page-content")}
        className="skip-link"
      >
        Skip to main content
      </a>
      {!forceDarkCanvas && <div className="lg-optics" aria-hidden="true" />}
      <header className="cmd-dock no-print">
        <nav aria-label="Page navigation" className="cmd-dock-bar sq-xl">
          <div style={{ display: "flex", alignItems: "center", gap: 6, minWidth: 0 }}>
            <a
              href={routeToHref(backRoute)}
              onClick={(e) => {
                if (
                  !e.defaultPrevented &&
                  e.button === 0 &&
                  !e.metaKey &&
                  !e.ctrlKey &&
                  !e.shiftKey &&
                  !e.altKey &&
                  onBack
                ) {
                  e.preventDefault();
                  onBack();
                }
              }}
              className="dock-util-btn pill dock-back-link"
            >
              <span aria-hidden="true" style={{ fontSize: 16, lineHeight: 1 }}>
                {"\u2039"}
              </span>
              <span className="back-label-desktop">{backLabel}</span>
              <span className="back-label-mobile">{mobileBackLabel}</span>
            </a>
            <a
              href={routeToHref("home")}
              onClick={(e) => handleSpaClick(e, onNavigate, "")}
              className="dock-id framed-dock-id"
            >
              <span className="dock-name">Al Sharma</span>
              <span className="dock-green-pill pill">Port.io AMER + DVC</span>
            </a>
          </div>

          {onNavigate && (
            <div className="dock-seg pill" role="group" aria-label="Site sections">
              <a
                href={routeToHref("resume")}
                onClick={(e) => handleSpaClick(e, onNavigate, "resume")}
                aria-current={currentRoute === "resume" ? "page" : undefined}
                className="dock-nav-btn pill"
              >
                R&eacute;sum&eacute;
              </a>
              <a
                href={routeToHref("explorations")}
                onClick={(e) => handleSpaClick(e, onNavigate, "explorations")}
                aria-current={currentRoute === "explorations" ? "page" : undefined}
                className="dock-nav-btn pill"
              >
                Explorations
              </a>
              <a
                href={routeToHref("travel")}
                onClick={(e) => handleSpaClick(e, onNavigate, "travel")}
                aria-current={currentRoute === "travel" ? "page" : undefined}
                className="dock-nav-btn pill"
              >
                Travel
              </a>
            </div>
          )}

          <div className="dock-actions">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("open-cmdk"))}
              className="dock-util-btn pill"
              title="Open quick jump index (Cmd+K)"
            >
              <span className="dock-cmdk-desktop">
                Index <span aria-hidden="true">&#8984;K</span>
              </span>
              <span className="dock-cmdk-mobile">Menu</span>
            </button>
            {!forceDarkCanvas && (
              <button
                type="button"
                onClick={toggleTheme}
                className="dock-util-btn pill"
                title={
                  theme === "dark"
                    ? "Switch to Alabaster Pearl Light theme"
                    : "Switch to Smoked Obsidian Dark theme"
                }
              >
                <span className="theme-label-desktop">
                  {theme === "dark" ? "Pearl Light" : "Obsidian Dark"}
                </span>
                <span className="theme-label-mobile">
                  {theme === "dark" ? "Light" : "Dark"}
                </span>
              </button>
            )}
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("open-contact"))}
              className="apple-btn-primary pill dock-cta-compact"
            >
              Contact
            </button>
          </div>
        </nav>
      </header>
      <div id="page-content" tabIndex={-1} style={{ paddingTop: 12, outline: "none" }}>
        {children}
      </div>
    </div>
  );
}
