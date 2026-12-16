"use client";
import {useEffect,useState} from "react";
import {createClient} from "@supabase/supabase-js";
import {Truck,MapPin,CheckCircle2,Package} from "lucide-react";
const steps=["Booked","Vehicle Assigned","In Transit","Reached Destination","Delivered"];
const url=process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
const db=url&&key?createClient(url,key):null;
export default function TrackPage(){
 const [token,setToken]=useState<string|null>(null),[record,setRecord]=useState<any>(null),[loading,setLoading]=useState(true);
 useEffect(()=>{setToken(new URLSearchParams(window.location.search).get("token"))},[]);
 useEffect(()=>{let active=true;if(token===null)return; (async()=>{if(!db||!token){setLoading(false);return;}const {data,error}=await db.rpc("get_public_tracking",{p_token:token});if(active){setRecord(!error&&data?.length?data[0]:null);setLoading(false)}})();return()=>{active=false}},[token]);
 if(loading)return <main className="track"><section className="trackcard">Loading shipment status…</section></main>;
 if(!record)return <main className="track"><section className="trackcard"><h1>Tracking link unavailable</h1><p>Please check the link or contact the sender.</p></section></main>;
 const current=steps.indexOf(record.status);
 return <main className="track"><section className="trackcard"><div className="trackbrand"><Truck/> <b>POSITRON</b></div><p className="eyebrow">SHIPMENT TRACKING</p><h1>Your shipment status</h1><p className="muted">Consignment {record.consignment_no}</p><div className="current"><small>CURRENT STATUS</small><h2>{record.status}</h2><p>Last updated: {new Date(record.updated_at).toLocaleString("en-IN")}</p></div><div className="routegrid"><div><small>FROM</small><p><MapPin size={14}/> {record.origin}</p></div><div><small>TO</small><p><MapPin size={14}/> {record.destination}</p></div><div><small>CUSTOMER</small><p>{record.customer_name}</p></div><div><small>VEHICLE</small><p>{record.vehicle_no}</p></div></div><hr/><h3>Shipment progress</h3>{steps.map((s,i)=><div className={i<=current?"step done":"step"} key={s}>{i<=current?<CheckCircle2 size={18}/>:<Package size={18}/>}<b>{s}</b>{i===current&&<small>CURRENT</small>}</div>)}<p className="muted">For assistance, please contact the sender.</p></section></main>
}
