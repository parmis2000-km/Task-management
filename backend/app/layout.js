export const metadata = {
  title: "Task Management API",
  description: "Backend API for Task Management",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}