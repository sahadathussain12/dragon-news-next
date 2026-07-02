import BreakingNews from "@/conponents/shared/BreakingNews";
import Header from "@/conponents/shared/Header";
import Navber from "@/conponents/shared/Navber";

const MainLayoutPage = ({ children }) => {
  return <div>
    <Header />
    <BreakingNews/>
    <Navber />
    {children}
    </div>;
};

export default MainLayoutPage;
