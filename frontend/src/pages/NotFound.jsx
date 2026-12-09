import{useEffect}from"react";
import{Link}from"react-router-dom";
import{ArrowLeft,ArrowUpRight,Compass}from"lucide-react";
import{setSeo}from"../lib/seo";
import Header from"../components/Header";
import Footer from"../components/Footer";
import demoCompany from"../data/detail";
export default function NotFound(){
  useEffect(()=>{setSeo({title:"Page not found | Fizaul Fabric",description:"The page you are looking for could not be found. Explore our tie collection and catalogue.",path:"/404"});},[]);
  return <><Header company={demoCompany}/><main className="not-found-page"><div className="not-found-art"><span>FF</span><i>404</i></div><div className="eyebrow dark"><i/> WRONG TURN, BEAUTIFULLY STITCHED</div><h1>This page is<br/><em>out of the pattern.</em></h1><p>The page you're looking for may have moved, been removed, or the link may be incorrect. Let's get you back to something worth discovering.</p><div className="not-found-actions"><Link className="btn btn-dark" to="/"><ArrowLeft size={16}/> Back to home</Link><Link className="not-found-link" to="/catalogue">Explore the catalogue <ArrowUpRight size={15}/></Link></div><div className="not-found-foot"><Compass size={15}/> FABRIC CENTER · TIES MADE WITH DETAIL</div></main><Footer company={demoCompany}/></>;
}
