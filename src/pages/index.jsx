import Layout from "./Layout.jsx";

import Datenschutz from "./Datenschutz";

import Fliegengitter from "./Fliegengitter";

import Galerie from "./Galerie";

import Home from "./Home";

import Impressum from "./Impressum";

import Kaltwintergarten from "./Kaltwintergarten";

import Kontakt from "./Kontakt";

import Terrassenueberdachung from "./Terrassenueberdachung";

import VordachBeschattung from "./VordachBeschattung";

import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';

const PAGES = {
    
    Datenschutz: Datenschutz,
    
    Fliegengitter: Fliegengitter,
    
    Galerie: Galerie,
    
    Home: Home,
    
    Impressum: Impressum,
    
    Kaltwintergarten: Kaltwintergarten,
    
    Kontakt: Kontakt,
    
    Terrassenueberdachung: Terrassenueberdachung,
    
    VordachBeschattung: VordachBeschattung,
    
}

function _getCurrentPage(url) {
    if (url.endsWith('/')) {
        url = url.slice(0, -1);
    }
    let urlLastPart = url.split('/').pop();
    if (urlLastPart.includes('?')) {
        urlLastPart = urlLastPart.split('?')[0];
    }

    const pageName = Object.keys(PAGES).find(page => page.toLowerCase() === urlLastPart.toLowerCase());
    return pageName || Object.keys(PAGES)[0];
}

// Create a wrapper component that uses useLocation inside the Router context
function PagesContent() {
    const location = useLocation();
    const currentPage = _getCurrentPage(location.pathname);
    
    return (
        <Layout currentPageName={currentPage}>
            <Routes>            
                
                    <Route path="/" element={<Datenschutz />} />
                
                
                <Route path="/Datenschutz" element={<Datenschutz />} />
                
                <Route path="/Fliegengitter" element={<Fliegengitter />} />
                
                <Route path="/Galerie" element={<Galerie />} />
                
                <Route path="/Home" element={<Home />} />
                
                <Route path="/Impressum" element={<Impressum />} />
                
                <Route path="/Kaltwintergarten" element={<Kaltwintergarten />} />
                
                <Route path="/Kontakt" element={<Kontakt />} />
                
                <Route path="/Terrassenueberdachung" element={<Terrassenueberdachung />} />
                
                <Route path="/VordachBeschattung" element={<VordachBeschattung />} />
                
            </Routes>
        </Layout>
    );
}

export default function Pages() {
    return (
        <Router>
            <PagesContent />
        </Router>
    );
}