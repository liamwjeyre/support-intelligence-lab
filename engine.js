/* Support Intelligence Lab — original synthetic-data portfolio prototype. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.SupportLab = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const themes = [
    {id:'billing',name:'Billing & payments',area:'Commercial',base:166,views:295,success:.54,color:'#357bd4',gap:'Clarify failed-payment recovery and invoice errors'},
    {id:'access',name:'Account access',area:'Platform',base:117,views:230,success:.69,color:'#8658bd',gap:'Add a step-by-step account recovery guide'},
    {id:'integration',name:'Integrations & APIs',area:'Technical',base:139,views:178,success:.43,color:'#087e8b',gap:'Publish a troubleshooting decision tree for API authentication'},
    {id:'setup',name:'Setup & configuration',area:'Platform',base:94,views:244,success:.77,color:'#e08d43',gap:'Improve setup checklist and permissions examples'},
    {id:'reporting',name:'Reporting & analytics',area:'Technical',base:75,views:188,success:.61,color:'#6374af',gap:'Explain report discrepancies and refresh timing'},
    {id:'delivery',name:'Delivery & fulfilment',area:'Commercial',base:102,views:192,success:.66,color:'#36a378',gap:'Expand exception and tracking guidance'},
  ];
  const articles = [
    {id:'KB-101',theme:'billing',title:'Recover a failed payment',body:'Check the payment method status, confirm billing address and invoice balance, then retry payment. If the card is declined again, ask the card issuer about restrictions. Never request full card numbers.',updated:'2026-11-19'},
    {id:'KB-102',theme:'billing',title:'Find and reconcile an invoice',body:'Open Billing, select invoices, filter by invoice period and export the invoice PDF. Review currency, taxes and credits. Escalate an unresolved duplicate charge with the invoice reference.',updated:'2026-11-05'},
    {id:'KB-201',theme:'access',title:'Reset your password and recover access',body:'Use the password reset link and verify your email. If you have lost access to your authenticator, follow account recovery using your recovery codes and verified ownership process. Never share credentials.',updated:'2026-12-01'},
    {id:'KB-202',theme:'access',title:'Resolve role and permission issues',body:'Review the assigned workspace role, confirm the account is active and verify the required permissions. An authorised administrator can update access using least privilege.',updated:'2026-10-28'},
    {id:'KB-301',theme:'integration',title:'Diagnose API authentication errors',body:'For a 401 or 403 API response, verify token expiry, endpoint, permissions and authorisation header. Rotate exposed credentials through the approved process and rerun a minimal request.',updated:'2026-11-24'},
    {id:'KB-302',theme:'integration',title:'Troubleshoot webhook delivery',body:'Verify the endpoint is reachable, check webhook signature validation, delivery logs and HTTP response status. Retry only after resolving the underlying failure and make processing idempotent.',updated:'2026-11-21'},
    {id:'KB-401',theme:'setup',title:'Configure a new workspace',body:'Complete the setup checklist, configure regional settings and invite authorised teammates. Validate access permissions and test your integration before switching to production.',updated:'2026-12-03'},
    {id:'KB-501',theme:'reporting',title:'Understand report refresh and data discrepancies',body:'Confirm report time zone, filters, date range and data refresh delay. Compare like-for-like metrics. Export underlying records and escalate persistent discrepancies with reproduction steps.',updated:'2026-11-30'},
    {id:'KB-601',theme:'delivery',title:'Investigate shipment tracking exceptions',body:'Check tracking information, carrier status and the shipment reference. If tracking has not updated, review carrier processing windows. For a confirmed delivery exception, follow the escalation procedure.',updated:'2026-11-22'},
    {id:'KB-602',theme:'delivery',title:'Manage fulfilment and delivery exceptions',body:'Check the fulfilment status before modifying the delivery workflow. Review address validation, dispatch dates and carrier handover. Record the exception reason and communicate the next step.',updated:'2026-11-12'},
  ];
  const stop = new Set('a an the to for from with of is are in on it this that my i how can do does what when why and or as at by you your be been not have has we our'.split(' '));
  function tokenize(s) {
    return String(s).toLowerCase().match(/[a-z0-9]+/g)?.filter(x=>!stop.has(x)).map(x=>x.length>5&&x.endsWith('ing')?x.slice(0,-3):x.length>4&&x.endsWith('s')?x.slice(0,-1):x)||[];
  }
  function generate(){
    const rows=[];
    for(let w=0;w<12;w++) for(let j=0;j<themes.length;j++){
      const t=themes[j]; const season=1+(w-5.5)*.021+Math.sin((w+1)*(j+2)*.61)*.10;
      const spike=(t.id==='integration'&&w>=8)?1.21:1;
      const contacts=Math.round(t.base*season*spike);
      const views=Math.round(t.views*(1+(w-5.5)*.013+Math.cos(w*.73+j)*.11));
      const success=Math.max(0,Math.min(views,Math.round(views*(t.success+Math.sin(w*.47+j)*.036))));
      rows.push({week:w+1,theme:t.id,area:t.area,contacts,views,success});
    }
    return rows;
  }
  const rows=generate();
  const pct=(n,d)=>d?100*n/d:0;
  function analyse({weeks=8,area='all'}={}){
    const n=Math.min(12,Math.max(1,Math.floor(Number(weeks)||8)));
    const visible=rows.filter(r=>r.week>12-n&&(area==='all'||r.area===area));
    const selected=themes.filter(t=>area==='all'||t.area===area);
    const total=(a,key)=>a.reduce((s,r)=>s+r[key],0);
    const contacts=total(visible,'contacts'), views=total(visible,'views'), success=total(visible,'success');
    const summaries=selected.map(t=>{const rr=visible.filter(r=>r.theme===t.id);
      const c=total(rr,'contacts'),v=total(rr,'views'),s=total(rr,'success');
      return {...t,contacts:c,views:v,success:s,rate:pct(s,v),score:c*(v?safeRatio(v-s,v):0)};
    }).sort((a,b)=>b.score-a.score);
    const weekly=Array.from({length:n},(_,i)=>13-n+i).map(week=>{const rr=visible.filter(r=>r.week===week);
      return {week,contacts:total(rr,'contacts'),views:total(rr,'views'),success:total(rr,'success')};
    });
    return {period:n,area,contacts,views,success,rate:pct(success,views),summaries,weekly};
  }
  function safeRatio(a,b){return b?a/b:0;}
  function search(query,{limit=3}={}){
    const terms=[...new Set(tokenize(query))];if(!terms.length)return [];
    const docs=articles.map(a=>({...a,titleTerms:tokenize(a.title),bodyTerms:tokenize(a.body)}));
    const df=Object.fromEntries(terms.map(term=>[term,docs.filter(d=>d.titleTerms.includes(term)||d.bodyTerms.includes(term)).length]));
    return docs.map(d=>{const hits=terms.filter(t=>d.titleTerms.includes(t)||d.bodyTerms.includes(t));
      const score=hits.reduce((sum,t)=>sum+(Math.log((docs.length+1)/(df[t]+1))+1)*(d.titleTerms.includes(t)?2.4:1),0);
      return {id:d.id,title:d.title,body:d.body,theme:d.theme,updated:d.updated,matched:hits,score,coverage:hits.length/terms.length};
    }).filter(r=>r.score>0).sort((a,b)=>b.score-a.score||b.coverage-a.coverage||a.id.localeCompare(b.id)).slice(0,limit);
  }
  function impact(contacts,deflection,minutes,hourly){
    const clamp=(n,min,max)=>Math.min(max,Math.max(min,Number(n)||0));
    const prevented=Math.round(clamp(contacts,0,1e9)*clamp(deflection,0,100)/100);
    const hours=prevented*clamp(minutes,0,240)/60;
    return {prevented,hours,value:hours*clamp(hourly,0,1000)};
  }
  return {themes,articles,rows,tokenize,analyse,search,impact};
});
