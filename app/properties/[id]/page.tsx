import CurrencyEstimate from "../../components/CurrencyEstimate";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { inventory, collectionUnits, money, layoutLabel } from "../../inventory-data";
import { floorDrawings, handoverLabel, propertyDetails } from "../../property-details";
import { SiteHeader, SiteFooter } from "../../components/SiteChrome";
import { whatsappHref } from "../../service-data";
import { developerMedia } from "../../developer-media";
import DeveloperMediaGallery from "../../components/DeveloperMediaGallery";
import approvedPhotos from "../../data/approved-property-photos.json";
import { SITE_URL } from "../../seo";

type Props={params:Promise<{id:string}>};
export async function generateMetadata({params}:Props):Promise<Metadata>{
  const {id}=await params;
  const unit=collectionUnits.find(u=>u.id===id);
  if(!unit)return{title:"Property not found",robots:{index:false,follow:true}};
  const project=inventory.projects[unit.projectId];
  const title=`${project.name} · ${layoutLabel(unit)} ${unit.type}`;const description=`${layoutLabel(unit)} · ${unit.type.toLowerCase()} in ${project.district}, ${project.emirate}. ${unit.size.toLocaleString("en-US", {maximumFractionDigits:0})} ft² at ${money(unit.price)}. View available floor plans, payment terms and expected handover.`;
  return{title,description,alternates:{canonical:`/properties/${id}`},openGraph:{title,description,url:`/properties/${id}`,type:"website",images:[{url:project.image,alt:`${project.name} project illustration`}]},twitter:{card:"summary_large_image",title,description,images:[project.image]}};
}

export default async function Property({params}:Props){
  const{id}=await params;
  const unit=collectionUnits.find(u=>u.id===id);
  if(!unit)notFound();
  const project=inventory.projects[unit.projectId];
  const details=propertyDetails.projects[unit.projectId];
  const media=developerMedia[unit.id];
  const drawings=floorDrawings(unit);
  const paymentPlans=details?.paymentPlans||[];
  const gallery=(details?.images||[]).filter(src=>src!==project.image&&approvedPhotos.includes(src));
  const documents=details?.documents||[];
  const additionalDrawings=(details?.unitPlanCounts?.[unit.number]||0)>drawings.length;
  const handover=handoverLabel(details?.completion||project.completion);
  const area=`${unit.size.toLocaleString("en-US", {maximumFractionDigits:0})} ft²`;
  const sqm=`${(unit.size/10.7639104167).toLocaleString("en-US",{maximumFractionDigits:2})} m²`;
  const enquiry=`Hello Mark & Alice, I am interested in the developer-stock ${unit.type.toLowerCase()} at ${project.name}, ${project.emirate}: ${layoutLabel(unit)} · ${unit.type.toLowerCase()}, ${unit.size} sq ft, listed at ${money(unit.price)} (checked 23 September 2026). Please confirm availability, the floor plan, payment plan and handover date.`;
  const requestPlan=whatsappHref(`Hello Mark & Alice, please send me the floor plan for ${layoutLabel(unit)} ${unit.type.toLowerCase()} at ${project.name}, ${project.emirate}, ${area}, listed at ${money(unit.price)}.`);
  const structuredData={"@context":"https://schema.org","@graph":[{"@type":"RealEstateListing","@id":`${SITE_URL}/properties/${unit.id}#listing`,url:`${SITE_URL}/properties/${unit.id}`,name:`${project.name} · ${layoutLabel(unit)} ${unit.type}`,description:`Developer-stock ${unit.type.toLowerCase()} in ${project.district}, ${project.emirate}.`,dateModified:"2026-09-23",mainEntityOfPage:`${SITE_URL}/properties/${unit.id}`,image:`${SITE_URL}${project.image}`,offers:{"@type":"Offer",price:unit.price,priceCurrency:"AED",availability:"https://schema.org/LimitedAvailability",url:`${SITE_URL}/properties/${unit.id}`,seller:{"@id":`${SITE_URL}/#organization`}},about:{"@type":"Residence",name:project.name,floorSize:{"@type":"QuantitativeValue",value:unit.size,unitCode:"FTK"},address:{"@type":"PostalAddress",addressLocality:project.district,addressRegion:project.emirate,addressCountry:"AE"}}},{"@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"Home",item:SITE_URL},{"@type":"ListItem",position:2,name:"New developments",item:`${SITE_URL}/new-launches`},{"@type":"ListItem",position:3,name:project.name,item:`${SITE_URL}/properties/${unit.id}`}]}]};
  return <main className="propertyPage">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structuredData).replace(/</g,"\\u003c")}}/>
    <SiteHeader/>
    <div className="shell propertyBreadcrumb"><Link href="/new-launches">All developer stock</Link><span>{project.emirate} / {project.district}</span></div>
    <section className="propertyIntro shell">
      <div><p className="eyebrow">{project.developer} · Developer stock</p><h1>{project.name}</h1><p className="propertySubtitle">{layoutLabel(unit)} · {unit.type}</p></div>
      <div><p className="propertyPrice">{money(unit.price)}<CurrencyEstimate aed={unit.price}/></p><p className="signaturePriceExact">AED {unit.price.toLocaleString("en-US")} asking price</p><p>Listed price · Checked 23 September 2026</p></div>
    </section>
    <dl className="propertyKeyFacts shell"><div><dt>Property size</dt><dd>{area}<small>{sqm}</small></dd></div><div><dt>Expected handover</dt><dd>{handover}</dd></div><div><dt>Floor plan</dt><dd><a href="#floor-plan">{drawings.length ? `${drawings.length} drawing${drawings.length===1?"":"s"}` : "On request"} </a></dd></div><div><dt>Payment plan</dt><dd><a href="#payment-plan">{paymentPlans.length ? `${paymentPlans.length} option${paymentPlans.length===1?"":"s"}` : "On request"} </a></dd></div></dl>
    {media&&<nav className="propertyMediaNav shell" aria-label="Explore property media"><a href="#developer-media">Watch the villa film </a><a href="#floor-plan">Explore the floor plans </a></nav>}
    <figure className="propertyImage shell"><img src={project.image} alt={`${project.name} project illustration`} width="1200" height="750"/><figcaption>Project image / architectural illustration. The exact unit outlook and finishes require confirmation.</figcaption></figure>
    <section className="propertyDetails shell"><div><p className="eyebrow">The details</p><h2>A closer <em>look.</em></h2><dl>{[["Property type",unit.type],["Layout",layoutLabel(unit)],["Size",`${area} / ${sqm}`],["Price per ft²",unit.pricePerSqft ? `AED ${unit.pricePerSqft.toLocaleString("en-US",{maximumFractionDigits:2})}` : ""],["Unit configuration",unit.height],["Floor",unit.floor],["View",unit.view],["Community",project.district],["Emirate",project.emirate],["Developer",project.developer],["Expected handover",handover],["Ownership",project.ownership],["Furnishing",project.furnishing]].filter(([,value])=>value).map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl><p className="propertySource">Source: GenieMap project inventory · 23 September 2026. Handover is the source’s expected completion period; an exact date requires confirmation.</p></div>
      <aside><p className="eyebrow">Personally curated</p><h2>Make the<br/><em>next move.</em></h2><p>Speak with Mark &amp; Alice about this property. We will confirm the developer’s current allocation, payment schedule and reservation terms.</p><a className="button dark" href={whatsappHref(enquiry)}>Enquire about this property </a><p className="propertyDisclaimer">Availability and prices may change. This listing is a dated stock snapshot, not a reservation or a live inventory feed.</p></aside>
    </section>
    {media&&<DeveloperMediaGallery media={media} poster={project.image}/>}
    {gallery.length>0 && <section className="propertyDocumentSection shell" id="gallery"><header><div><p className="eyebrow">The setting</p><h2>Picture <em>the address.</em></h2></div><p>Explore the project’s architecture and surroundings. Images may include architectural illustrations and show the development rather than this exact unit.</p></header><div className="projectGallery">{gallery.slice(0,3).map((src,i)=><a key={src} href={src}><img src={src} alt={`${project.name} project view ${i+2}`} loading="lazy"/></a>)}</div>{gallery.length>3&&<details className="moreProjectPhotos"><summary>View {gallery.length-3} more project photographs </summary><div className="projectGallery">{gallery.slice(3).map((src,i)=><a key={src} href={src}><img src={src} alt={`${project.name} project view ${i+5}`} loading="lazy"/></a>)}</div></details>}</section>}
    <section className="propertyDocumentSection shell" id="floor-plan"><header><div><p className="eyebrow">{layoutLabel(unit)} · {area}</p><h2>The <em>floor plan.</em></h2></div><p>{media ? <>Furnished floor-plan visualisations from Aldar’s visualisations of this home. Open at full size for dimensions. Confirm final plans and inclusions with the developer.</> : drawings.length ? "Explore the drawings linked to this unit in the source inventory. Open a drawing at full size to read the room dimensions." : "The floor plan is available by enquiry. We will confirm the current drawing for this exact unit."}</p></header>
      {drawings.length ? <div className="floorPlanGrid">{drawings.map((drawing,index)=><figure key={drawing.url}><a href={drawing.url} aria-label={`Open ${drawing.label||`floor plan ${index+1}`} at full size`}><img src={drawing.url} alt={`${project.name}, ${layoutLabel(unit)}: ${drawing.label||`floor plan ${index+1}`}`} loading="lazy"/></a><figcaption><span>{drawing.label||`Floor plan ${index+1}`}</span><a href={drawing.url}>Open full size </a></figcaption></figure>)}</div> : <a className="textLink" href={requestPlan}>Request this floor plan </a>}
      {additionalDrawings&&<p className="additionalDrawings">Additional drawings are available by enquiry. <a href={requestPlan}>Request the complete floor-plan set </a></p>}
    </section>
    <section className="propertyDocumentSection paymentSection shell" id="payment-plan"><header><div><p className="eyebrow">Payment &amp; handover</p><h2>A clear <em>schedule.</em></h2></div><p>Expected handover: <strong>{handover}</strong>. {paymentPlans.length ? "These are the project’s published payment options. Confirm which option and terms apply to this unit before reservation." : "Contact us for the current developer payment schedule and the terms available for this unit."}</p></header>
      <div className="paymentPlanList">{paymentPlans.map(plan=><details className="paymentPlanCard" key={plan.id} open={paymentPlans.length===1}><summary><span>{plan.name}</span><small>{plan.description}</small></summary><table><caption className="visually-hidden">{plan.name} payment milestones</caption><thead><tr><th scope="col">Payment / fees</th><th scope="col">When due</th></tr></thead><tbody>{plan.milestones.map((milestone,index)=><tr key={index}><td>{milestone.amount}</td><td>{milestone.timing}</td></tr>)}</tbody></table></details>)}</div>
      <a className="textLink" href={whatsappHref(enquiry)}>Confirm this unit’s payment terms </a>
    </section>
    {documents.length>0&&<section className="propertyDocumentSection shell"><header><div><p className="eyebrow">Further reading</p><h2>The project <em>collection.</em></h2></div><p>Read the published project brochures and supporting documents. Unit availability and contractual terms require confirmation.</p></header><ul className="projectDocuments">{documents.map(doc=><li key={doc.url}><a href={doc.url.startsWith("/") && !doc.url.startsWith("//") ? doc.url : whatsappHref(`Hello Mark & Alice, please send me the ${doc.label} for ${project.name}.`)}>{doc.url.startsWith("/") ? doc.label : `Request ${doc.label}`} </a></li>)}</ul></section>}
    <SiteFooter/>
  </main>;
}
