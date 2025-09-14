import { useState } from "react";
import Layout from "@/components/Layout";
import Composer from "@/components/Composer";
import Inbox from "@/components/Inbox";
import KeyManager from "@/components/KeyManager";
import Settings from "@/components/Settings";
import DemoNotice from "@/components/DemoNotice";

const Index = () => {
  const [currentPage, setCurrentPage] = useState("demo");

  const renderPage = () => {
    switch (currentPage) {
      case "demo":
        return <DemoNotice />;
      case "compose":
        return <Composer />;
      case "inbox":
        return <Inbox />;
      case "keys":
        return <KeyManager />;
      case "settings":
        return <Settings />;
      default:
        return <DemoNotice />;
    }
  };

  return (
    <Layout currentPage={currentPage} onPageChange={setCurrentPage}>
      {renderPage()}
    </Layout>
  );
};

export default Index;
