import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Жергиликтүү база (PGlite) WASM колдонот, аны бандлга кошпойбуз
  serverExternalPackages: ["@electric-sql/pglite"],
};

export default nextConfig;
