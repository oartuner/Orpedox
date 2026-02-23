import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/OrpedoxCatalog.pdf",
        headers: [
          {
            key: "Content-Disposition",
            value: 'attachment; filename="OrpedoxCatalog.pdf"',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
