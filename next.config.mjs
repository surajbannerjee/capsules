/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [new URL('https://delicate-shortbread-43bb46.netlify.app/**')],
    },
};

export default nextConfig;
