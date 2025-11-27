import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
 // reactStrictMode: true,
  images: {
    // domains: [ 'localhost:8000','127.0.0.1','localhost','tutorteach.ca','images.leadconnectorhq.com','tw-production.s3.amazonaws.com','storage.googleapis.com'], // Add the external image domain

remotePatterns: [
  {
    protocol: 'http',
    hostname: 'localhost',
    port: '8000',
    pathname: '/storage/**',
  },
  {
    protocol: 'http',
    hostname: '127.0.0.1',
    port: '8000',
    pathname: '/storage/**',
  },
  {
    protocol: 'http',
    hostname: '::1',
    port: '8000',
    pathname: '/storage/**',
  },
],
  },
  // remotePatterns: [
  //   {
  //     protocol: 'http',
  //     hostname: 'localhost',
  //     port: '8000',
  //     pathname: '/storage/**',
  //   },
  //   {
  //     protocol: 'http',
  //     hostname: '127.0.0.1',
  //     port: '8000',
  //     pathname: '/storage/**',
  //   }
  // ],
 
};

export default nextConfig;
