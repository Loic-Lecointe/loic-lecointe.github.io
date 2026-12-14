import Image from "next/image";

type RimcolonyImageProps = {
  alt: string;
  sizes: string;
  className: string;
  fetchPriority?: "high";
};

// Both stay lazy so the browser only downloads the one matching the theme.
export function RimcolonyImage({ className, ...props }: RimcolonyImageProps) {
  const shared = { ...props, width: 1920, height: 1290 };

  return (
    <>
      <Image
        {...shared}
        alt={props.alt}
        src="/rimcolony.webp"
        className={`${className} dark:hidden`}
      />
      <Image
        {...shared}
        alt={props.alt}
        src="/rimcolony-dark.webp"
        className={`${className} hidden dark:block`}
      />
    </>
  );
}
