/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "delicate-shortbread-43bb46.netlify.app",
            },
        ],
    },
};

export default nextConfig;
