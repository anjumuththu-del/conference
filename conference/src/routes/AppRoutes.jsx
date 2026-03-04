import { BrowserRouter,Routes,Route } from "react-router-dom";

import Register from "../pages/Register";
import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import Events from "../pages/Events";
import RegisterEvent from "../pages/RegisterEvent";
import QRCodePage from "../pages/QRCodePage";
import QRScanner from "../pages/QRScanner";
import Attendance from "../pages/Attendance";
import CertificatePage from "../pages/CertificatePage";

function AppRoutes(){

return(

<BrowserRouter>

<Routes>

<Route path="/" element={<Register/>} />
<Route path="/login" element={<Login/>} />
<Route path="/dashboard" element={<Dashboard/>} />
<Route path="/events" element={<Events/>} />
<Route path="/register-event" element={<RegisterEvent/>} />
<Route path="/qr-ticket" element={<QRCodePage/>}/>
<Route path="/qr-scanner" element={<QRScanner/>}/>
<Route path="/attendance" element={<Attendance />} />
<Route path="/certificate" element={<CertificatePage />} />

</Routes>

</BrowserRouter>

)

}

export default AppRoutes;