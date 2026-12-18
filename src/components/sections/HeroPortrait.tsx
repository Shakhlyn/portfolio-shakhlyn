'use client';

import type { ReactElement } from 'react';
import { useEffect, useRef, useState } from 'react';

import { CloseIcon } from '@/components/ui/icons/CloseIcon';
import { FOCUS_RING } from '@/constants/styles';
import { useScrollLock } from '@/hooks/useScrollLock';
import { cn } from '@/lib/cn';
import type { PortraitType } from '@/types/profile.types';

interface HeroPortraitProps {
  portrait: PortraitType;
}

/**
 * The hero byline's round avatar, which opens the wider photo in a dialog.
 *
 * A native `<dialog>` opened with `showModal()`: the browser supplies the top
 * layer, the inert page behind it, focus moving in and back to the avatar on
 * close, and Escape. What it does not supply is a scroll lock or closing on a
 * backdrop click, so both are added here.
 *
 * The large image is not in the DOM until the avatar is hovered, focused, or
 * pressed. Rendering it inside the closed dialog would download ~100 KB that
 * most visitors never ask for; waiting until the dialog opens would show an
 * empty frame while it loads. Pointer-enter gives it a head start.
 */
export const HeroPortrait = ({ portrait }: HeroPortraitProps): ReactElement => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isPrimed, setIsPrimed] = useState(false);

  useScrollLock(isOpen);

  // Keeps the native dialog in step with React state; `onClose` below covers
  // the reverse direction (Escape closes the dialog without asking React).
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  const prime = (): void => setIsPrimed(true);

  const open = (): void => {
    setIsPrimed(true);
    setIsOpen(true);
  };

  const close = (): void => setIsOpen(false);

  // Backdrop click. The dialog has no padding, so a click that lands on the
  // dialog element itself, not the image or the button, is on the backdrop.
  // A DOM listener rather than JSX `onClick`: jsx-a11y rightly flags a click
  // handler on a non-interactive element, and this one is only a mouse
  // shortcut — keyboard users already close with Escape or the close button.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClick = (event: globalThis.MouseEvent): void => {
      if (event.target === dialog) setIsOpen(false);
    };

    dialog.addEventListener('click', handleClick);
    return () => dialog.removeEventListener('click', handleClick);
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={open}
        onPointerEnter={prime}
        onFocus={prime}
        aria-haspopup="dialog"
        aria-label={`View a larger photo of ${portrait.alt}`}
        className={cn(
          'shrink-0 cursor-zoom-in rounded-full transition-opacity duration-150 hover:opacity-90',
          FOCUS_RING,
        )}
      >
        <img
          src={portrait.avatar.src}
          srcSet={portrait.avatar.srcSet}
          // Mirrors the size classes below, largest query first.
          sizes="(min-width: 1024px) 96px, 64px"
          alt=""
          width={portrait.avatar.width}
          height={portrait.avatar.height}
          // Above the fold: never lazy.
          fetchPriority="high"
          decoding="async"
          className="size-14 rounded-full border border-border object-cover md:size-16 lg:size-24"
        />
      </button>

      <dialog
        ref={dialogRef}
        onClose={close}
        aria-label={portrait.alt}
        className="m-auto overflow-visible bg-transparent p-0 backdrop:bg-black/50 backdrop:backdrop-blur-md"
      >
        {isPrimed ? (
          <img
            src={portrait.src}
            srcSet={portrait.srcSet}
            // Mirrors the width class below.
            sizes="min(360px, 85vw, 64dvh)"
            alt={portrait.alt}
            width={portrait.width}
            height={portrait.height}
            // A portrait, not a takeover: 360px wide, shrinking to fit narrow
            // screens (85vw) and short ones (64dvh wide = 80dvh tall at 4:5).
            // Arbitrary because no token expresses a viewport-relative cap.
            className="h-auto w-[min(22.5rem,85vw,64dvh)] rounded-lg"
          />
        ) : null}

        <button
          type="button"
          onClick={close}
          aria-label="Close photo"
          className={cn(
            'absolute top-3 right-3 grid size-11 place-items-center rounded-full bg-bg/80 text-fg backdrop-blur-sm transition-colors duration-150 hover:bg-bg',
            FOCUS_RING,
          )}
        >
          <CloseIcon />
        </button>
      </dialog>
    </>
  );
};
