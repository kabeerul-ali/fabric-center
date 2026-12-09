import{useEffect,useMemo,useState}from"react";
import{setSeo}from"../lib/seo";
import{MessageCircle,Check,ArrowLeft,PackageCheck}from"lucide-react";
import{Link,useParams}from"react-router-dom";
import toast from"react-hot-toast";
import demoTies from"../data/tie";
import demoCompany from"../data/detail";
import{request}from"../lib/api";
import{whatsappLink}from"../lib/whatsapp";
import Header from"../components/Header";
import Footer from"../components/Footer";

const fieldLabels={fabric:"Fabric",fabricType:"Fabric type",construction:"Construction",pattern:"Pattern",design:"Design",colour:"Primary colour",width:"Width",length:"Length",size:"Size",ageGroup:"Age group",fastening:"Fastening",logoType:"Logo type",logoPosition:"Logo position",materialComposition:"Material composition",gsm:"GSM",lining:"Lining",interlining:"Interlining",finish:"Finish",minimumOrderQuantity:"Minimum order quantity"};
const pretty=(value)=>typeof value==="number"?`${value} pieces`:value;
export default function Product(){
  const{id}=useParams();
  const fallback=useMemo(()=>demoTies.find(x=>String(x._id)===id||x.slug===id||x.seedId===id)||null,[id]);
  const[tie,setTie]=useState(fallback),[company,setCompany]=useState(demoCompany),[loading,setLoading]=useState(true),[activeImage,setActiveImage]=useState("");
  useEffect(()=>{if(tie)setSeo({title:`${tie.name} | Fizaul Fabric – Mahvish Fabric – Saurabh Fabric`,description:(tie.description||"Explore this tie style and request a quotation.").slice(0,160),path:`/tie/${encodeURIComponent(tie._id||tie.slug)}`,type:"product"});},[tie]);
  useEffect(()=>{let live=true;setTie(fallback);setActiveImage("");setLoading(true);Promise.allSettled([request(`/ties/${encodeURIComponent(id)}`),request("/company")]).then(([productResult,companyResult])=>{if(!live)return;if(productResult.status==="fulfilled")setTie(productResult.value||fallback);else setTie(fallback);if(companyResult.status==="fulfilled"&&companyResult.value)setCompany(companyResult.value);}).finally(()=>{if(live)setLoading(false);});return()=>{live=false;};},[id,fallback]);
  const images=useMemo(()=>[...new Set([tie?.imageUrl,...(tie?.images||[])].filter(Boolean))],[tie]);
  const specs=useMemo(()=>Object.entries(fieldLabels).map(([key,label])=>[label,pretty(tie?.[key])]).filter(([,value])=>value!==undefined&&value!==null&&value!==""&&value!==0),[tie]);
  const link=whatsappLink(company,tie);
  if(loading&&!tie)return <div className="page-loading">Loading tie details…</div>;
  if(!tie)return <><Header company={company}/><main className="not-found-inline"><span>PRODUCT UNAVAILABLE</span><h1>This tie could not be found.</h1><p>It may have been removed, or the link may be incorrect.</p><Link className="btn btn-dark" to="/">Explore collection</Link></main><Footer company={company}/></>;
  return <><Header company={company}/><main className="product-page tie-detail-page">
    <Link to="/" className="back"><ArrowLeft size={14}/> Back to collection</Link>
    <div className="product-layout">
      <div className="product-gallery"><div className="product-image">{(activeImage||images[0])?<img src={activeImage||images[0]} alt={tie.name}/>:<div className="placeholder">FABRIC CENTER</div>}</div>{images.length>1&&<div className="product-thumbnails">{images.map((src,index)=><button type="button" key={src} className={(activeImage||images[0])===src?"selected":""} onClick={()=>setActiveImage(src)} aria-label={`View product image ${index+1}`}><img src={src} alt={`${tie.name} view ${index+1}`}/></button>)}</div>}</div>
      <div className="product-info"><div className="eyebrow dark"><i/> {tie.category||"TIE COLLECTION"}</div><small className="sku">{tie.sku||"MADE TO ORDER"} {tie.slug?` · ${tie.slug}`:""}</small><h1>{tie.name}</h1><p>{tie.description||"Explore this carefully crafted tie style. Contact our team for pricing, available sizes and customisation options."}</p>
        <div className="product-highlights"><span><PackageCheck size={15}/> Made to order</span><span>Bulk & custom enquiries</span></div>
        <div className="specs">{specs.map(([label,value])=><div key={label}><span>{label}</span><b>{value}</b></div>)}</div>
        {tie.secondaryColours?.length>0&&<div className="detail-list"><span>Secondary colours</span><b>{tie.secondaryColours.join(", ")}</b></div>}
        {tie.availableSizes?.length>0&&<div className="detail-list"><span>Available sizes</span><b>{tie.availableSizes.join(" · ")}</b></div>}
        {tie.price>0?<p className="price-note">Indicative price: {tie.currency||"INR"} {tie.price} / {tie.priceUnit||"piece"}</p>:<p className="price-note">Pricing available on request · Bulk and custom orders welcome.</p>}
        {link?<a className="btn btn-dark deal" href={link} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Enquire about this tie on WhatsApp</a>:<button className="btn btn-dark deal" onClick={()=>toast.error("Add WhatsApp number in Company Details to enable enquiries.")}>WhatsApp number not set</button>}
        <p className="secure-note"><Check size={14}/> The WhatsApp enquiry includes this product's direct page link and product details.</p>
      </div>
    </div>
    {tie.specifications?.length>0&&<section className="extra"><h2>Additional specifications</h2>{tie.specifications.map((s,i)=><p key={`${s.label}-${i}`}><span>{s.label}</span><b>{s.value}</b></p>)}</section>}
  </main><Footer company={company}/></>;
}
