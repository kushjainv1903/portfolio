"use client";
import { useRef, useState, useEffect } from "react";
import { ArrowUpRight, Plus, X } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { sections, copy } from "@/data/portfolio";

export function Menu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (open) dialog.current?.showModal();
  }, [open]);
  function jump(id: string) {
    dialog.current?.close();
    const target = document.getElementById(id);
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({
      behavior:
        reduce || document.documentElement.hasAttribute("data-paused")
          ? "instant"
          : "smooth",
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
          <motion.nav
            initial={reduce ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
          >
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
                href={"#" + id}
                onClick={(e) => {
                  e.preventDefault();
                  jump(id);
                }}
              >
                <span className="label">0{i + 1}</span>
                {title}
                <ArrowUpRight size={18} className="ml-auto" />
              </a>
            ))}
          </motion.nav>
        )}
      </dialog>
    </>
  );
}
