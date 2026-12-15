import { useEffect, useRef } from "react";

declare global {
  interface Window {
    instgrm?: { Embeds?: { process: () => void } };
  }
}

const SCRIPT_SRC = "https://www.instagram.com/embed.js";

/**
 * Embed oficial do Instagram (embed.js).
 * O próprio Instagram define a altura do iframe, sem barra de rolagem interna
 * e sem espaço vazio sob o conteúdo.
 */
export function InstagramEmbed({ url, className }: { url: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let attempts = 0;

    const process = () => {
      if (cancelled) return;
      try {
        window.instgrm?.Embeds?.process();
      } catch {
        // o script pode ainda não estar pronto; a próxima tentativa resolve
      }
    };

    const waitForScript = () => {
      if (cancelled) return;
      process();
      const alreadyEmbedded = ref.current ? !ref.current.querySelector("blockquote") : true;
      if (alreadyEmbedded || attempts++ > 50) return;
      timer = setTimeout(waitForScript, 400);
    };

    if (!window.instgrm) {
      let script = document.querySelector<HTMLScriptElement>(`script[src="${SCRIPT_SRC}"]`);
      if (!script) {
        script = document.createElement("script");
        script.src = SCRIPT_SRC;
        script.async = true;
        script.defer = true;
        document.body.appendChild(script);
      }
      script.addEventListener("load", process);
    }

    waitForScript();

    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, [url]);

  return (
    <div ref={ref} className={className}>
      <blockquote
        className="instagram-media"
        data-instgrm-permalink={url}
        data-instgrm-version="14"
        style={{
          background: "#FFF",
          border: 0,
          borderRadius: "12px",
          boxShadow: "none",
          margin: 0,
          maxWidth: "540px",
          minWidth: "326px",
          padding: 0,
          width: "100%",
        }}
      >
        <a href={url} target="_blank" rel="noopener noreferrer">
          Ver este conteúdo no Instagram
        </a>
      </blockquote>
    </div>
  );
}
