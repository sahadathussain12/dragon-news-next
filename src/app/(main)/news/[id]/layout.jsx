import Header from "@/conponents/shared/Header";
import Navber from "@/conponents/shared/Navber";


const MainLayoutPage = ({children}) => {
    return (
        <div>
             <Header />
        <Navber /> 
            {children}
        </div>
    );
};

export default MainLayoutPage;