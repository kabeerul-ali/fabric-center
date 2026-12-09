export function whatsappLink(company,tie){
  const number=String(company?.whatsappNumber||company?.phone||import.meta.env.VITE_WHATSAPP_NUMBER||"").replace(/\\D/g,"");
  if(!number||!tie)return "";
  const productKey=tie?._id||tie?.slug||"";
  const url=productKey?`${window.location.origin}/tie/${encodeURIComponent(productKey)}`:"";
  const lines=["Hello, I am interested in this tie:",`Product: ${tie.name||""}`,`Product ID: ${tie._id||tie.slug||"Not available"}`,`Category: ${tie.category||""}`,`Fabric: ${tie.fabric||""}`,`Type: ${tie.tieType||""}`,`Size: ${tie.size||""}`,`Width: ${tie.width||""}`,`Length: ${tie.length||""}`,`SKU: ${tie.sku||""}`,`Product link: ${url}`,"Please share price and minimum order quantity."];
  return `https://wa.me/${number}?text=${encodeURIComponent(lines.join("\\n"))}`;
}
