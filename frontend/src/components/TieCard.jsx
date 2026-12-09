import{ArrowUpRight,Ruler}from"lucide-react";
import{Link}from"react-router-dom";
export default function TieCard({tie}){
  const productKey=tie._id||tie.slug;
  return <Link className="tie-card" to={`/tie/${encodeURIComponent(productKey)}`}>
    <div className="tie-photo">{tie.imageUrl?<img src={tie.imageUrl} alt={tie.name} loading="lazy"/>:<div className="placeholder">FABRIC CENTER</div>}{tie.featured&&<span className="tag">Featured</span>}<span className="photo-arrow"><ArrowUpRight/></span></div>
    <div className="tie-card-content"><div className="meta"><span>{tie.category}</span><span>{tie.fabric}</span></div><h3>{tie.name}</h3><p>{tie.description||"Quality-crafted tie for uniforms, teams and custom collections."}</p><div className="card-foot"><span><Ruler size={14}/>{tie.width||"Custom width"} · {tie.length||"Custom length"}</span><b>View details ↗</b></div></div>
  </Link>;
}
