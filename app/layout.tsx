import Header from "@/components/Header";
import "./globals.css";
import "./main.scss";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import Footer from "@/components/Footer";
import '@ant-design/v5-patch-for-react-19';

import { Provider } from "jotai";
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Provider>
          <AntdRegistry>
            <Header />
            <div className="main">{children}</div>
            <Footer />
          </AntdRegistry>
        </Provider>
      </body>
    </html>
  );
}
