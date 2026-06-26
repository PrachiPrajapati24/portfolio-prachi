import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HiMenu,
  HiX,
  HiHome,
  HiUser,
  HiCode,
  HiFolder,
  HiAcademicCap,
  HiMail,
} from "react-icons/hi";

import Container from "../components/Container";
import { useScrollSpy, useMediaQuery } from "../hooks/useScrollSpy";
import { profile } from "../data/profile";

const navItems = [
  {
    label: "Home",
    href: "#home",
    icon: HiHome,
  },
  {
    label: "About",
    href: "#about",
    icon: HiUser,
  },
  {
    label: "Skills",
    href: "#skills",
    icon: HiCode,
  },
  {
    label: "Projects",
    href: "#projects",
    icon: HiFolder,
  },
  {
    label: "Education",
    href: "#education",
    icon: HiAcademicCap,
  },
  {
    label: "Contact",
    href: "#contact",
    icon: HiMail,
  },
];

export default function Navbar() {
  const [isOpen, setIsOpen] =
    useState(false);

  const activeId =
    useScrollSpy([
      "home",
      "about",
      "skills",
      "projects",
      "education",
      "contact",
    ]);

  const isDesktop =
    useMediaQuery(
      "(min-width: 768px)"
    );

  return (
    <header
      className="
      fixed
      top-4
      left-1/2
      z-50
      -translate-x-1/2
      "
    >
      <Container>
        <nav
          className="
          rounded-2xl
          border
          border-purple-500/20
          bg-black/85
          backdrop-blur-xl
          shadow-[0_0_30px_rgba(168,85,247,0.15)]
          px-4
          py-3
          "
        >
          <div className="flex items-center gap-6">

            <a
              href="#home"
              className="
              text-lg
              font-bold
              text-white
              "
            >
              {profile.name.split(" ")[0]}
              <span className="text-purple-400">
                .
              </span>
            </a>

            {isDesktop ? (
              <ul className="flex items-center gap-2">

                {navItems.map(
                  (item) => {
                    const id =
                      item.href.replace(
                        "#",
                        ""
                      );

                    const Icon =
                      item.icon;

                    const active =
                      activeId === id;

                    return (
                      <li
                        key={
                          item.href
                        }
                      >
                        <a
                          href={
                            item.href
                          }
                          className="
                          relative
                          flex
                          items-center
                          gap-2
                          px-4
                          py-2
                          rounded-xl
                          transition-all
                          duration-300
                          "
                        >
                          {active && (
                            <motion.div
                              layoutId="activeTab"
                              className="
                              absolute
                              inset-0
                              rounded-xl
                              bg-purple-500/20
                              border
                              border-purple-400/30
                              "
                              transition={{
                                type:
                                  "spring",
                                stiffness: 350,
                                damping: 30,
                              }}
                            />
                          )}

                          <Icon
                            className={`
                            relative z-10
                            text-lg
                            transition-all
                            duration-300
                            ${
                              active
                                ? "text-purple-400 scale-110"
                                : "text-gray-400"
                            }
                            `}
                          />

                          <span
                            className={`
                            relative z-10
                            text-sm
                            font-medium
                            transition-all
                            duration-300
                            ${
                              active
                                ? "text-white"
                                : "text-gray-400"
                            }
                            `}
                          >
                            {
                              item.label
                            }
                          </span>
                        </a>
                      </li>
                    );
                  }
                )}

              </ul>
            ) : (
              <button
                onClick={() =>
                  setIsOpen(
                    !isOpen
                  )
                }
                className="
                text-white
                "
              >
                {isOpen ? (
                  <HiX size={24} />
                ) : (
                  <HiMenu size={24} />
                )}
              </button>
            )}
          </div>
        </nav>

        <AnimatePresence>
          {!isDesktop &&
            isOpen && (
              <motion.div
                initial={{
                  opacity: 0,
                  y: -20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  y: -20,
                }}
                className="
                mt-3
                rounded-2xl
                bg-black/90
                border
                border-purple-500/20
                backdrop-blur-xl
                overflow-hidden
                "
              >
                {navItems.map(
                  (item) => (
                    <a
                      key={
                        item.href
                      }
                      href={
                        item.href
                      }
                      onClick={() =>
                        setIsOpen(
                          false
                        )
                      }
                      className="
                      block
                      px-5
                      py-4
                      text-gray-300
                      hover:bg-purple-500/10
                      hover:text-white
                      transition
                      "
                    >
                      {
                        item.label
                      }
                    </a>
                  )
                )}
              </motion.div>
            )}
        </AnimatePresence>
      </Container>
    </header>
  );
}