"use client";
import { useRef, useState, useEffect } from "react";
import { ArrowUpRight, Plus, X } from "lucide-react";
import { useAnimate } from "framer-motion/mini";
import { sections, copy } from "@/data/portfolio";

export function Menu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [nav, animate] = useAnimate<HTMLElement>();
  const reduce = () =>
    matchMedia("(prefers-reduced-motion: reduce)").matches ||
    document.documentElement.hasAttribute("data-paused");
  useEffect(() => {
    if (!open) return;
    dialog.current?.showModal();
    if (nav.current && !reduce())
      animate(
        nav.current,
        { opacity: [0, 1], transform: ["translateY(-12px)", "translateY(0)"] },
        { duration: 0.22 },
      );
  }, [open, animate, nav]);
  function jump(id: string) {
    dialog.current?.close();
    const target = document.getElementById(id);
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({
      behavior: reduce() ? "instant" : "smooth",
    });
    history.pushState(null, "", "#" + id);
  }
  return (
    <>
      <button
        aria-haspopup="dialog"
        aria-controls="navigation"
        aria-expanded={open}
        aria-label={copy.menu}
        className="menuButton"
        onClick={() => {
          const line = window.innerHeight * 0.4;
          const current = sections.filter(([id]) =>
            (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= line
          ).at(-1);
          setActive(window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2
            ? "contact" : current?.[0] ?? "home");
          setOpen(true);
        }}
      >
        <Plus size={26} />
      </button>
      <dialog
        ref={dialog}
        id="navigation"
        aria-label={copy.menu}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
        onKeyDown={(e) => {
          if (e.key !== "Tab") return;
          const items =
            e.currentTarget.querySelectorAll<HTMLElement>("button,a");
          const first = items[0],
            last = items[items.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }}
      >
        {open && (
          <nav ref={nav}>
            <div className="flex items-center justify-between pl-4">
              <span className="label">{copy.navigation}</span>
              <button
                className="circle"
                aria-label={copy.close}
                onClick={() => dialog.current?.close()}
              >
                <X />
              </button>
            </div>
            {sections.map(([id, title], i) => (
              <a
                key={id}
                aria-current={id === active ? "location" : undefined}
                style={{ animationDelay: i * 35 + "ms" }}
                href={"#" + id}
                onClick={(e) => {
                  e.preventDefault();
                  jump(id);
                }}
              >
                <span className="label">0{i}</span>
                {title}
                <ArrowUpRight size={18} className="ml-auto" />
              </a>
            ))}
          </nav>
        )}
      </dialog>
    </>
  );
}
