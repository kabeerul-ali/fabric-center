import dotenv from "dotenv";
import mongoose from "mongoose";
import Tie from "../models/Tie.js";
import Catalogue from "../models/Catalogue.js";
import Company from "../models/CompanyDetail.js";

dotenv.config();

const tieImageUrls = {
  striped: "https://images.unsplash.com/photo-1591730087907-00102ab11f34?auto=format&fit=crop&w=1000&q=85",
  bow: "https://images.unsplash.com/photo-1697335638994-f5f4599f93c6?auto=format&fit=crop&w=1000&q=85",
  tieInUse: "https://images.unsplash.com/photo-1507092405095-9ed82457290a?auto=format&fit=crop&w=1000&q=85",
  patterned: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=1000&q=85",
  bowInUse: "https://images.unsplash.com/photo-1654125993024-21246ad59714?auto=format&fit=crop&w=1000&q=85"
};

function getTieImage(slug) {
  if (slug.includes("bow-tie") || slug.includes("bowtie")) {
    return slug === "bow-tie-classic" ? tieImageUrls.bow : tieImageUrls.bowInUse;
  }
  if (slug.includes("stripe")) return tieImageUrls.striped;
  if (/polka|geometric|floral|jacquard|herringbone|woven|printed/.test(slug)) {
    return tieImageUrls.patterned;
  }
  return tieImageUrls.tieInUse;
}

const tieSeeds = [
  ["classic-school-satin-tie","Classic School Satin Tie","School & Uniform Ties","Regular","Satin","Plain","Navy Blue","7 cm","145 cm","Adult","Standard necktie","A classic plain satin-look school uniform tie style. Colour, dimensions and school identity can be customised to an approved reference."],
  ["striped-school-uniform-tie","Striped School Uniform Tie","School & Uniform Ties","Regular","Polyester","Striped","Navy Blue / Maroon","7 cm","145 cm","Adult","Standard necktie","A traditional striped uniform tie concept for schools, academies and institutions. Final stripe spacing and colours are confirmed from the buyer's reference."],
  ["junior-school-tie","Junior School Tie","School & Uniform Ties","Regular","Polyester","Plain","Royal Blue","6 cm","120 cm","Junior","Standard necktie","A shorter junior-size uniform tie concept. The final length should be selected against the wearer's age and size."],
  ["kids-elastic-loop-tie","Kids Elastic Loop Tie","School & Uniform Ties","Elastic loop","Polyester","Plain","Bottle Green","6 cm","30 cm","Kids","Elastic loop","A children's uniform tie concept with an elastic neck loop. Loop fit and safety details must be confirmed before production."],
  ["custom-school-logo-tie","Custom School Logo Tie","School & Logo Ties","Regular","Polyester","Logo repeat","Navy Blue","7 cm","145 cm","Adult","Standard necktie","A school identity tie concept with space for a repeating crest or emblem. Logo artwork, repeat scale and placement require customer approval."],
  ["corporate-classic-necktie","Corporate Classic Necktie","Corporate & Formal Ties","Regular","Polyester","Plain","Charcoal Grey","8 cm","148 cm","Adult","Standard necktie","A versatile plain corporate necktie concept for staff uniforms, events and formalwear."],
  ["corporate-slim-tie","Corporate Slim Tie","Corporate & Formal Ties","Slim","Polyester","Plain","Black","6 cm","148 cm","Adult","Standard necktie","A slimmer-profile formal tie concept. Final blade width can be adjusted to the approved design."],
  ["corporate-skinny-tie","Corporate Skinny Tie","Corporate & Formal Ties","Skinny","Polyester","Plain","Burgundy","5 cm","145 cm","Adult","Standard necktie","A narrow fashion necktie concept for coordinated teams, hospitality and events."],
  ["wide-formal-necktie","Wide Formal Necktie","Corporate & Formal Ties","Wide","Polyester","Plain","Midnight Blue","9 cm","150 cm","Adult","Standard necktie","A wider-blade formal necktie concept. Dimensions are indicative style references, not a confirmed production specification."],
  ["jacquard-woven-tie","Jacquard Woven Tie","Woven & Textured Ties","Regular","Jacquard","Woven motif","Burgundy","8 cm","148 cm","Adult","Standard necktie","A textured jacquard-style tie concept with a woven motif. Motif scale and colourway are finalised from an approved sample."],
  ["micro-jacquard-tie","Micro Jacquard Tie","Woven & Textured Ties","Regular","Jacquard","Micro texture","Steel Blue","8 cm","148 cm","Adult","Standard necktie","A subtle micro-pattern woven tie concept for business and formal collections."],
  ["herringbone-woven-tie","Herringbone Woven Tie","Woven & Textured Ties","Regular","Woven fabric","Herringbone","Grey","8 cm","148 cm","Adult","Standard necktie","A classic herringbone-texture tie concept. Actual weave and fabric composition are subject to sample approval."],
  ["printed-geometric-tie","Printed Geometric Tie","Printed & Pattern Ties","Regular","Polyester","Geometric print","Navy Blue / White","8 cm","148 cm","Adult","Standard necktie","A geometric printed necktie concept for corporate, event and retail collections."],
  ["floral-print-necktie","Floral Print Necktie","Printed & Pattern Ties","Regular","Polyester","Floral print","Blue / Multi","8 cm","148 cm","Adult","Standard necktie","A floral print tie concept. Artwork and repeat pattern can be reviewed before an order is confirmed."],
  ["diagonal-stripe-necktie","Diagonal Stripe Necktie","Printed & Pattern Ties","Regular","Polyester","Diagonal stripe","Navy Blue / Silver","8 cm","148 cm","Adult","Standard necktie","A diagonal stripe tie concept suitable for coordinated uniforms and formal collections."],
  ["polka-dot-necktie","Polka Dot Necktie","Printed & Pattern Ties","Regular","Polyester","Polka dot","Black / White","8 cm","148 cm","Adult","Standard necktie","A polka-dot patterned tie concept with configurable dot scale and colour combination."],
  ["custom-printed-logo-tie","Custom Printed Logo Tie","Custom Logo Ties","Regular","Polyester","Printed logo","Royal Blue","8 cm","148 cm","Adult","Standard necktie","A custom printed branding tie concept. Print method, artwork, repeat and colour matching require approval."],
  ["embroidered-logo-tie","Embroidered Logo Tie","Custom Logo Ties","Regular","Polyester","Embroidered logo","Navy Blue","8 cm","148 cm","Adult","Standard necktie","A branded tie concept with an embroidered logo placement. Embroidery size, thread colours and position are confirmed from artwork."],
  ["woven-logo-tie","Woven Logo Tie","Custom Logo Ties","Regular","Jacquard","Woven logo","Maroon","8 cm","148 cm","Adult","Standard necktie","A tie concept with a woven-in repeating brand motif. Artwork suitability depends on the final weave and detail size."],
  ["satin-evening-tie","Satin Evening Tie","Satin & Occasion Ties","Regular","Satin","Plain","Champagne","8 cm","148 cm","Adult","Standard necktie","A smooth-look occasion tie concept for events, hospitality and coordinated formal attire."],
  ["bow-tie-classic","Classic Bow Tie","Bow Ties","Bow tie","Polyester","Plain","Black","12 cm","6 cm","Adult","Adjustable strap","A classic bow tie concept for formalwear, hospitality and event uniforms. Neck adjustment range must be confirmed."],
  ["pre-tied-bow-tie","Pre-Tied Bow Tie","Bow Ties","Pre-tied bow tie","Polyester","Plain","Navy Blue","12 cm","6 cm","Adult","Hook or adjustable strap","A pre-tied bow tie concept. Fastening choice and neck adjustment are confirmed for the intended wearer."],
  ["kids-bow-tie","Kids Bow Tie","Bow Ties","Kids bow tie","Polyester","Plain","Red","10 cm","5 cm","Kids","Adjustable strap","A smaller bow tie concept for children's events and uniforms. Fit and fastening are confirmed before production."],
  ["zipper-ready-tie","Zipper Tie","Convenience & Speciality Ties","Zipper","Polyester","Plain","Navy Blue","7 cm","45 cm","Adult","Zipper fastening","A ready-to-wear zipper tie concept designed for quick fastening. Final mechanism and dimensions require sample confirmation."],
  ["clip-on-necktie","Clip-On Necktie","Convenience & Speciality Ties","Clip-on","Polyester","Plain","Black","7 cm","45 cm","Adult","Safety clip","A clip-on tie concept for uniforms and situations where a conventional knot is not preferred. Clip construction must be confirmed."],
  ["ascot-cravat","Ascot Cravat","Speciality & Occasion Ties","Ascot","Polyester","Plain","Silver Grey","12 cm","120 cm","Adult","Wrap and tuck","An ascot-style neckwear concept for formal and occasion styling. Final pattern and dimensions are confirmed by reference."],
  ["custom-event-tie","Custom Event Tie","Custom & Promotional Ties","Regular","Polyester","Custom artwork","Custom colour","8 cm","148 cm","Adult","Standard necktie","A made-to-design event tie concept for conferences, campaigns, clubs and special occasions. Artwork and colours are subject to approval."]
];


async function run() {
  if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is required in backend/.env");
  await mongoose.connect(process.env.MONGODB_URI);
  let insertedTies = 0;
  let existingTies = 0;
  const savedTies = [];

  for (let index = 0; index < tieSeeds.length; index += 1) {
    const [slug,name,category,tieType,fabric,pattern,colour,width,length,ageGroup,fastening,description] = tieSeeds[index];
    const imageUrl = getTieImage(slug);
    const record = {
      name, slug, sku: `FF-${String(index + 1).padStart(3, "0")}`, category, tieType, fabric,
      fabricType: fabric, construction: "", pattern, design: pattern, colour, width, length,
      size: ageGroup, ageGroup, fastening, logoType: /logo/i.test(name) ? "Custom branding" : "",
      logoPosition: /logo/i.test(name) ? "As per approved artwork" : "",
      materialComposition: "", gsm: "", lining: "", interlining: "", finish: "",
      availableSizes: [ageGroup], minimumOrderQuantity: 0, price: null, priceUnit: "piece",
      priceOnRequest: true, description, specifications: [
        { label: "Style", value: tieType },
        { label: "Fabric reference", value: fabric },
        { label: "Pattern", value: pattern },
        { label: "Colour", value: colour },
        { label: "Size group", value: ageGroup },
        { label: "Customisation", value: "Confirm design, dimensions and material before order" }
      ],
      imageUrl, images: [imageUrl], featured: index < 6, status: "active", sortOrder: index + 1
    };
    const existing = await Tie.findOne({ slug });
    const tie = await Tie.findOneAndUpdate(
      { slug },
      { $setOnInsert: record },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    // Backfill image fields on records created by an earlier seed run, without
    // replacing any image that an admin has already uploaded.
    if (existing && !existing.imageUrl) {
      tie.imageUrl = imageUrl;
      tie.images = Array.isArray(existing.images) && existing.images.length
        ? existing.images
        : [imageUrl];
      await tie.save();
    } else if (existing && (!Array.isArray(existing.images) || existing.images.length === 0)) {
      tie.images = [existing.imageUrl];
      await tie.save();
    }
    if (existing) existingTies += 1; else insertedTies += 1;
    savedTies.push(tie);
  }

  let insertedCatalogues = 0;
  let existingCatalogues = 0;
  for (let index = 0; index < savedTies.length; index += 1) {
    const tie = savedTies[index];
    const catalogueCode = `FF-CAT-${String(index + 1).padStart(3, "0")}`;
    const existing = await Catalogue.findOne({ catalogueCode });
    await Catalogue.findOneAndUpdate(
      { catalogueCode },
      { $setOnInsert: {
        title: tie.name,
        description: `Catalogue entry for ${tie.name}. Confirm final material, dimensions, artwork and order quantity for a quotation.`,
        catalogueCode, tie: tie._id, tieSlug: tie.slug, category: tie.category, fabric: tie.fabric,
        price: 0, priceUnit: "piece", minimumQuantity: 0, maximumQuantity: null, currency: "INR",
        effectiveFrom: null, effectiveTo: null,
        notes: "Price on request. No rate or minimum production quantity has been assumed.",
        status: "active", sortOrder: index + 1
      } },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    if (existing) existingCatalogues += 1; else insertedCatalogues += 1;
  }

  const company = await Company.findOne().sort({ createdAt: 1 });
  const companyFields = {
    companyName: "Fizaul Fabric | Mahvish Fabric | Saurabh Fabric",
    tagline: "Tie Collections • Custom Designs • Bulk Enquiries",
    description: "Explore school, corporate, satin, jacquard, printed, logo, bow, zipper, clip-on and custom tie styles. Contact the team to confirm materials, specifications and quotations."
  };
  if (company) await Company.findByIdAndUpdate(company._id, { $set: companyFields }, { runValidators: true });
  else await Company.create(companyFields);

  console.log(JSON.stringify({
    message: "Tie catalogue seed completed.",
    ties: { inserted: insertedTies, alreadyPresent: existingTies, total: savedTies.length },
    catalogues: { inserted: insertedCatalogues, alreadyPresent: existingCatalogues, total: savedTies.length },
    companyBranding: companyFields.companyName,
    note: "Seeded ties now receive representative Unsplash reference photos. Replace them with approved product photography and confirm material composition, prices and production minimums before publishing product-specific claims."
  }, null, 2));
}

run()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    if (mongoose.connection.readyState) await mongoose.disconnect();
  });
