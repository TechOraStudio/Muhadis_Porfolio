import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const WHATSAPP_MESSAGE =
  "Hello Muhammad Muhadis! I visited your portfolio and would like to discuss a project with you.";

const SOCIAL_LINKS = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/techorastudio",
    side: "right",
    className: "social-dock-linkedin",
    icon: (
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 .001-4.124 2.062 2.062 0 0 1-.001 4.124zM6.99 20.452H3.67V9h3.32v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    ),
  },
  {
    name: "WhatsApp",
    href: `https://wa.me/923157645361?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
    side: "right",
    className: "social-dock-whatsapp",
    icon: (
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    ),
  },
  {
    name: "Fiverr",
    href: "https://www.fiverr.com/s/Q2NXlwR",
    side: "left",
    className: "social-dock-fiverr",
    icon: (
      <path d="M23.004 15.588a.995.995 0 1 0 .002-1.99.995.995 0 0 0-.002 1.99zm-.996-3.705h-.85c-.546 0-.84.41-.84 1.092v2.466h-1.61v-3.558h-.684c-.547 0-.84.41-.84 1.092v2.466h-1.61v-4.874h1.61v.74c.264-.574.626-.74 1.163-.74h1.972v.74c.264-.574.625-.74 1.162-.74h.527v1.316zm-6.786 1.501h-3.359c.088.546.43.858 1.006.858.43 0 .732-.175.83-.487l1.425.4c-.351.848-1.22 1.364-2.255 1.364-1.748 0-2.549-1.355-2.549-2.515 0-1.14.703-2.505 2.45-2.505 1.856 0 2.471 1.384 2.471 2.408 0 .224-.01.37-.02.477zm-1.562-.945c-.04-.42-.342-.81-.889-.81-.508 0-.81.225-.908.81h1.797zM7.508 15.44h1.416l1.767-4.874h-1.62l-.86 2.837-.878-2.837H5.72l1.787 4.874zm-6.6 0H2.51v-3.558h1.524v3.558h1.591v-4.874H2.51v-.302c0-.332.235-.536.606-.536h.918V8.412H2.85c-1.162 0-1.943.712-1.943 1.755v.4H0v1.316h.908v3.558z" />
    ),
  },
  {
    name: "Upwork",
    href: "https://www.upwork.com/freelancers/~010dd916e5ddcd2edc?mp_source=share",
    side: "left",
    className: "social-dock-upwork",
    icon: (
      <path d="M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703-.001 1.489-1.212 2.702-2.704 2.702zm0-8.14c-2.539 0-4.51 1.649-5.31 4.366-1.22-1.834-2.148-4.036-2.687-5.892H7.828v7.112c-.002 1.406-1.141 2.546-2.547 2.548-1.405-.002-2.543-1.143-2.545-2.548V3.492H0v7.112c0 2.914 2.37 5.303 5.281 5.303 2.913 0 5.283-2.389 5.283-5.303v-1.19c.529 1.107 1.182 2.229 1.974 3.221l-1.673 7.873h2.797l1.213-5.71c1.063.679 2.285 1.109 3.686 1.109 3 0 5.439-2.452 5.439-5.45 0-3-2.439-5.439-5.439-5.439z" />
    ),
  },
];

export default function SocialContactDock() {
  const { pathname } = useLocation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let frameId = 0;

    const updateVisibility = () => {
      const viewportHeight = window.innerHeight;
      let shouldShow = true;

      if (pathname === "/") {
        const hero = document.querySelector(".home-hero");
        shouldShow = !hero || hero.getBoundingClientRect().bottom <= 0;
      } else if (pathname === "/about") {
        const introHeading = document.querySelector(".about-page-copy h2");
        const introElements = [
          document.querySelector(".about-page-photo"),
          introHeading,
        ].filter(Boolean);

        if (introElements.length) {
          const introRects = introElements.map((element) =>
            element.getBoundingClientRect()
          );
          const introStarted = introRects.some(
            (rect) => rect.top < viewportHeight
          );
          const introFinished = introHeading
            ? introHeading.getBoundingClientRect().bottom <= 0
            : introRects.every((rect) => rect.bottom <= 0);
          shouldShow = !introStarted || introFinished;
        }
      }

      setIsVisible(shouldShow);
    };

    const handleScroll = () => {
      if (frameId) return;
      frameId = window.requestAnimationFrame(() => {
        frameId = 0;
        updateVisibility();
      });
    };

    updateVisibility();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", updateVisibility);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateVisibility);
      window.cancelAnimationFrame(frameId);
    };
  }, [pathname]);

  return (
    <aside
      className={`social-dock${isVisible ? " is-visible" : ""}`}
      aria-label="Social media and contact links"
    >
      {["left", "right"].map((side) => (
        <ul className={`social-dock-group social-dock-${side}`} key={side}>
          {SOCIAL_LINKS.filter((link) => link.side === side).map((link, index) => (
            <li
              className="social-dock-item"
              key={link.name}
              style={{ "--dock-item-index": index }}
            >
              <a
                className={`social-dock-link ${link.className}`}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.name}
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  focusable="false"
                >
                  {link.icon}
                </svg>
                <span className="social-dock-tooltip" aria-hidden="true">
                  {link.name}
                </span>
              </a>
            </li>
          ))}
        </ul>
      ))}
    </aside>
  );
}
