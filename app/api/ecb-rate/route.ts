const FALLBACK={rate:369.65,date:"2026-12-04",live:false};

export async function GET(){
  try{
    const url="https://data-api.ecb.europa.eu/service/data/EXR/D.HUF.EUR.SP00.A?format=csvdata&lastNObservations=1&detail=dataonly";
    const response=await fetch(url,{headers:{accept:"text/csv"},cf:{cacheTtl:21600,cacheEverything:true}} as RequestInit);
    if(!response.ok) return Response.json(FALLBACK,{headers:{"cache-control":"public, max-age=3600"}});
    const csv=await response.text(),lines=csv.trim().split(/\r?\n/),headers=lines[0].split(","),values=lines.at(-1)?.split(",")??[];
    const rate=Number(values[headers.indexOf("OBS_VALUE")]),date=values[headers.indexOf("TIME_PERIOD")];
    if(!(rate>0)||!date) throw new Error("ECB response did not contain a usable HUF observation");
    return Response.json({rate,date,live:true},{headers:{"cache-control":"public, max-age=21600"}});
  }catch{return Response.json(FALLBACK,{headers:{"cache-control":"public, max-age=3600"}})}
}
