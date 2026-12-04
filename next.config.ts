import type { NextConfig } from "next";

/** Endereço oficial do site. O www e o endereço antigo da Vercel redirecionam para cá. */
const DOMAIN = "drweslleycabral.com.br";
const OLD_HOSTS = [`www.${DOMAIN}`, "dr-weslley-cabral.vercel.app"];

const nextConfig: NextConfig = {
  async redirects() {
    return OLD_HOSTS.map((host) => ({
      source: "/:path*",
      has: [{ type: "host" as const, value: host }],
      destination: `https://${DOMAIN}/:path*`,
      permanent: true,
    }));
  },
};

export default nextConfig;
