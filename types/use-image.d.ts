declare module 'use-image' {
  export default function useImage(
    url: string,
    crossOrigin?: "anonymous" | "use-credentials",
    referrerPolicy?: string
  ): [HTMLImageElement | undefined, "loading" | "loaded" | "failed"];
}