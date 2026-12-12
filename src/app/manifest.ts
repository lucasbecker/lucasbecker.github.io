import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Lucas Becker Felisberto - Desenvolvedor Full Stack",
    short_name: "Lucas Becker",
    description:
      "Portfólio de Lucas Becker Felisberto, desenvolvedor Full Stack especialista em Front-End.",
    lang: "pt-BR",
    start_url: "/",
    display: "standalone",
    background_color: "#191919",
    theme_color: "#191919",
  };
}
