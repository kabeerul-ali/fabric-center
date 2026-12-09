import{Navigate,Route,Routes,useParams}from"react-router-dom";
import Home from"./pages/Home";
import Product from"./pages/Product";
import Catalogue from"./pages/Catalogue";
import NotFound from"./pages/NotFound";
import Admin from"./admin/Admin";

export default function App(){
  return <Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/tie/:id" element={<Product/>}/>
    {/* Keep old shared/bookmarked product URLs working. */}
    <Route path="/product/:productId" element={<LegacyProductRedirect/>}/>
    <Route path="/catalogue" element={<Catalogue/>}/>
    <Route path="/admin" element={<Admin/>}/>
    <Route path="*" element={<NotFound/>}/>
  </Routes>;
}
function LegacyProductRedirect(){const{productId}=useParams();return <Navigate to={`/tie/${encodeURIComponent(productId)}`} replace/>;}
