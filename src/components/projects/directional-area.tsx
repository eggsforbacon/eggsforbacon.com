"use client";

import { MouseEvent, Ref, RefObject, useRef, useState } from "react";
import MenuLink from "@/components/ui/menu-link";
import ExternalLink from "next/link";
import { useGSAP } from "@gsap/react";
import { Projects } from "@/utils/animations";
import { QueryParams } from "next-intl/navigation";
import { Path } from "@/i18n/routing";
import Image from "next/image";

const DirectionalArea = ({
  label = "",
  href,
  description,
  tags,
}: {
  label?: string;
  href?: string | Path | (Path & { query?: QueryParams });
  description: string;
  tags: string[];
}) => {
  const projectAreaRef = useRef<HTMLDivElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const imageRefs = useRef<HTMLDivElement[]>([]);
  const [imageIndex, setImageIndex] = useState<number>(0);

  const { contextSafe } = useGSAP({ scope: projectAreaRef });

  function getBounds<T extends HTMLElement>(
    ref: RefObject<T | null>,
    e: React.MouseEvent<T>,
  ): { bounds: DOMRect; client: { x: number; y: number } } {
    const bounds = ref!.current!.getBoundingClientRect();
    return {
      bounds,
      client: { x: e.clientX - bounds.left, y: e.clientY - bounds.top },
    };
  }

  const getIsFromAbove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!projectAreaRef.current) return true;
    const bounds = projectAreaRef.current.getBoundingClientRect();
    const centerY = bounds.top + bounds.height / 2;
    return e.clientY < centerY;
  };

  const handleMouseEnter = contextSafe((e: MouseEvent<HTMLDivElement>) => {
    if (!overlayRef.current) return;

    const isFromAbove = getIsFromAbove(e);

    Projects.hoverSlideInOverlay({
      overlay: overlayRef.current,
      isFromAbove,
    });
  });

  const handleMouseLeave = contextSafe((e: MouseEvent<HTMLDivElement>) => {
    if (!overlayRef.current) return;

    const isLeavingToAbove = getIsFromAbove(e);

    Projects.hoverSlideOutOverlay({
      overlay: overlayRef.current,
      isFromAbove: isLeavingToAbove,
    });
  });

  const handleMouseOver = contextSafe((e: MouseEvent<HTMLDivElement>) => {
    if (!overlayRef.current) return;



  });

  return (
    <div
      ref={projectAreaRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseOver={handleMouseOver}
      className="relative overflow-clip w-full flex flex-col items-center font-tik-tok-sans"
    >
      <div className="relative h-full w-full flex justify-between items-center gap-2 px-32 py-8">
        <h3 className="uppercase font-stretch-extra-expanded font-black text-7xl">
          {label ?? "undefined"}
        </h3>
        <aside className="relative flex flex-col items-end justify-center gap-8 max-w-96 text-end">
          <p>{description}</p>
          <ul className="flex items-center justify-end gap-4">
            {tags.map((tag, i) => {
              return (
                <li
                  key={i}
                  className="rounded-full border boder-neutral-400/30 text-sm text-neutral-400 px-2 py-1 text-nowrap"
                >
                  {tag}
                </li>
              );
            })}
          </ul>
        </aside>
      </div>
      <div
        ref={overlayRef}
        className="invisible absolute bg-flamingo w-full h-full flex items-center justify-between gap-2 px-32 py-8"
      >
        <MenuLink>
          {href && (
            <ExternalLink
              href={href}
              target="_blank"
              rel="noreferer"
              className="uppercase font-stretch-extra-expanded font-black text-7xl transition-all duration-200 delay-100 hover:text-black"
            >
              {label}
            </ExternalLink>
          )}
          {!href && label && (
            <h3 className="uppercase font-stretch-extra-expanded font-black text-7xl">
              {label}
            </h3>
          )}
        </MenuLink>
        <aside className="relative flex flex-col items-end justify-center gap-8 max-w-96 text-end">
          <p>{description}</p>
          <ul className="flex items-center justify-end gap-4">
            {tags.map((tag, i) => {
              return (
                <li
                  key={i}
                  className="text-nowrap rounded-full border boder-neutral-400/30 text-sm text-flamingo-200 px-2 py-1 transition-all duration-200 hover:bg-black hover:border-black hover:text-flamingo hover:scale-[1.01] cursor-pointer"
                >
                  {tag}
                </li>
              );
            })}
          </ul>
        </aside>
        {Projects.getTrailImages(label, 6).map((src, index) => (
          <div
            key={index}
            ref={(el) => {
              imageRefs.current[index] = el!;
            }}
            className="absolute top-0 left-0 w-60 h-44 rounded overflow-hidden pointer-events-none opacity-0"
          >
            <Image
              src={src}
              alt={`Trail Image ${index}`}
              fill
              sizes="240px"
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default DirectionalArea;
