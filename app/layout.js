import "./globals.css";

export const metadata = {
  title: "Safari Greens | Personally Hosted Journeys to Africa",
  description:
    "Door-to-door luxury safari, golf, and sightseeing journeys through South Africa and Zimbabwe. Personally hosted from your doorstep. From $12,500 per person.",
  openGraph: {
    title: "Safari Greens | Personally Hosted Journeys to Africa",
    description:
      "Experience Africa the way it was meant to be — intimately, personally, and without compromise.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}
