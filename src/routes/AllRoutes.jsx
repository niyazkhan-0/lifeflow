import { Route, Routes } from "react-router-dom"
import { Home, AboutUs, FindDonar, BeDonar, PageNotFound, CampsPage, AuthPage } from './../pages';

export const AllRoutes = () => {
  return (
    <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/beDonor" element={<BeDonar/>}/>
        <Route path="/findDonor" element={<FindDonar/>}/>
        <Route path="/aboutUs" element={<AboutUs/>}/>
        <Route path="*" element={<PageNotFound/>}/>
        <Route path="/campsPage" element={<CampsPage/>}/>
        <Route path="/login&signup" element={<AuthPage/>}/>
    </Routes>
  )
}
