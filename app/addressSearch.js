// Geoapify provides a match level and confidence, not a guarantee of an exact entrance.
const normalize=s=>String(s||'').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
export function cleanHouse(s){return String(s||'').trim().replace(/^(?:house|building|villa)\s*(?:no\.?|number|#)?\s*[:#-]?\s*/i,'').trim()}
export function rankAddressResults(rows,building=''){
 const house=normalize(cleanHouse(building));
 return rows.filter(x=>x.country_code==='om'&&Number.isFinite(Number(x.lat))&&Number.isFinite(Number(x.lon))).map(x=>{
  const type=x.result_type||'unknown',confidence=Number(x.rank?.confidence||0),houseMatch=!!house&&normalize(x.housenumber)===house;
  const buildingMatch=type==='building'&&houseMatch&&confidence>=.75&&Number(x.rank?.confidence_street_level||0)>=.75;
  const level=buildingMatch?'building':type==='street'?'street':type==='building'||type==='amenity'?'nearby':'area';
  const score=(level==='building'?3:level==='street'?2:level==='nearby'?1:0)*10+confidence;
  return {lat:Number(x.lat),lng:Number(x.lon),label:x.formatted||[x.address_line1,x.address_line2].filter(Boolean).join(', '),level,score};
 }).filter(x=>x.label).sort((a,b)=>b.score-a.score).filter((x,i,a)=>a.findIndex(y=>y.label===x.label)===i).slice(0,5);
}
