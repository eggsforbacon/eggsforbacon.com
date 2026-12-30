"use client";

import ExternalLink from "next/link";
import { useEffect, useRef, useState } from "react";
import { Hero as HeroAnimations } from "@/utils/animations";

const Footer = () => {
  const linkHoverStyle: string =
    "inline-block relative before:content-[''] before:absolute before:-bottom-4 before:left-1/2 before:-translate-x-1/2 before:w-0 before:h-1 before:opacity-0 before:transition-all before:duration-300 before:bg-flamingo hover:before:w-full hover:before:opacity-100 transition-all duration-300 hover:scale-105 hover:text-flamingo";
  const socials: string =
    "transition duration-300 ease-in-out hover:cursor-pointer [&>*]:transition [&>*]:duration-300 [&>*]:ease-in-out focus:[&>*]:scale-95 focus:text-flamingo";

  const copyRef = useRef<HTMLHeadingElement | null>(null);
  const counterCopyRef = useRef<HTMLHeadingElement | null>(null);
  const [mounted, setMounted] = useState<boolean>(false);

  useEffect(() => {
    if (window) {
      setMounted(true);
      if (copyRef.current) {
        HeroAnimations.animateCopy(copyRef.current);
      }
      if (counterCopyRef.current) {
        HeroAnimations.animateCounterCopy(counterCopyRef.current);
      }
    }
  }, [copyRef, counterCopyRef]);

  return (
    <>
      <footer className="fixed bottom-0 z-1 bg-black h-screen max-h-272 flex flex-col overflow-x-clip w-full max-w-[1920px]">
        <section
          className={
            "flex flex-col bg-black z-0 h-full w-full justify-start mb-4 md:mb-0 mt-48 relative"
          }
        >
          <div
            className={`pb-64 flex flex-col items-center justify-end relative text-center font-bold uppercase text-[9rem] leading-60 font-cossette-titre tracking-tighter ${mounted ? "opacity-100" : "opacity-0"}`}
          >
            <h1
              ref={copyRef}
              className="absolute top-1/2 left-1/2 -translate-1/2 w-full text-white/20"
            >
              MARA HERNÁNDEZ
            </h1>
            <span
              ref={counterCopyRef}
              aria-hidden
              className="absolute top-1/2 left-1/2 -translate-1/2 w-full text-flamingo-100"
            >
              MARA HERNÁNDEZ
            </span>
          </div>
          <section
            className={
              "w-full flex flex-col items-center justify-center h-full md:h-auto leading-16 -pt-16 md:pt-16"
            }
          >
            <ul
              className={
                "w-full flex items-center justify-center gap-4 -mt-24 md:mt-0 px-6 lg:px-32 flex-wrap md:gap-8 lg:gap-10 xl:gap-14 2xl:gap-16 md:text-2xl lg:text-3xl xl:text-4xl 2xl:text-5xl tracking-tighter! font-light text-white"
              }
            >
              <li className={"text-center w-24 grow"}>
                <ExternalLink
                  passHref
                  className={socials}
                  href={"https://www.linkedin.com/in/samuelhernandezcifuentes--/"}
                  target={"_blank"}
                  rel={"noreferrer"}
                >
                  <p className={linkHoverStyle}>Linkedin</p>
                </ExternalLink>
              </li>
              <li className={"text-center w-24 grow"}>
                <ExternalLink
                  passHref
                  className={socials}
                  href={"mailto:mara.hernandez.cifuentes@gmail.com"}
                  target={"_blank"}
                  rel={"noreferrer"}
                >
                  <p className={linkHoverStyle}>E-mail</p>
                </ExternalLink>
              </li>
              <li className={"text-center w-24 grow"}>
                <ExternalLink
                  passHref
                  className={socials}
                  href={"https://www.instagram.com/eggsforbacon__/"}
                  target={"_blank"}
                  rel={"noreferrer"}
                >
                  <p className={linkHoverStyle}>Instagram</p>
                </ExternalLink>
              </li>
            </ul>
          </section>

          <section
            className={
              "flex flex-col md:flex-row md:pt-12 md:pb-4 px-6 md:px-16 items-center md:items-end justify-between"
            }
          >
            {/*<div className={"w-full md:w-1/3 md:order-2"}>
                    <FooterForm s={footer} lang={lang} />
                </div>*/}

            <div
              className={
                "flex flex-row items-center justify-between w-full md:hidden mt-8"
              }
            >
              <ul
                className={
                  "text-sm flex flex-col items-start justify-start gap-2 text-off-white font-light"
                }
              >
                <li>
                  <ExternalLink
                    className={
                      "transition duration-300 ease-in-out hover:text-muted-teal focus:text-muted-teal"
                    }
                    href={"tel:+576024072035"}
                    target={"_blank"}
                    rel={"noreferrer"}
                  >
                    (602) 407 2035
                  </ExternalLink>
                </li>
                <li>
                  <ExternalLink
                    className={
                      "transition duration-300 ease-in-out hover:text-muted-teal focus:text-muted-teal"
                    }
                    href={"mailto:mara.hernandez.cifuentes@gmail.com"}
                    target={"_blank"}
                    rel={"noreferrer"}
                  >
                    mara.hernandez.cifuentes@gmail.com
                  </ExternalLink>
                </li>
                <li
                  className={
                    "transition duration-300 ease-in-out hover:text-muted-teal focus:text-muted-teal"
                  }
                >
                  {"Baden-Württemberg, Deutschland"}
                </li>
              </ul>
            </div>

            <ul
              className={
                "hidden absolute bottom-4 left-16 md:flex md:w-1/3 text-sm md:text-base flex-col items-start justify-start gap-2 text-white font-light md:mb-12"
              }
            >
              <li>
                <ExternalLink
                  className={
                    "transition duration-300 ease-in-out hover:text-muted-teal focus:text-muted-teal"
                  }
                  href={"tel:+491727549523"}
                  target={"_blank"}
                  rel={"noreferrer"}
                >
                  172 4754 9523
                </ExternalLink>
              </li>
              <li>
                <ExternalLink
                  className={
                    "transition duration-300 ease-in-out hover:text-muted-teal focus:text-muted-teal"
                  }
                  href={"mailto:mara.hernandez.cifuentes@gmail.com"}
                  target={"_blank"}
                  rel={"noreferrer"}
                >
                  mara.hernandez.cifuentes@gmail.com
                </ExternalLink>
              </li>
              <li
                className={
                  "transition duration-300 ease-in-out hover:text-muted-teal focus:text-muted-teal"
                }
              >
                {"Baden-Württemberg, Deutschland"}
              </li>
            </ul>

            {/*<div className={"hidden md:flex md:w-1/3 md:order-3 justify-end"}>
                    <FooterLogo lang={lang} />
                </div>*/}
          </section>
        </section>
      </footer>
    </>
  );
};

export default Footer;
