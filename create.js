import {db,requireAdmin,send,method,handler} from "../lib/admin.js";
export default handler(async(req,res)=>{method(req,"POST");const admin=await requireAdmin(req);const {title,visibility="private",recording=false}=req.body||{};if(!title?.trim())throw Object.assign(new Error("Broadcast title is required"),{status:400});
const account=process.env.CLOUDFLARE_ACCOUNT_ID,token=process.env.CLOUDFLARE_API_TOKEN;if(!account||!token)throw new Error("Cloudflare Stream is not configured.");
const response=await fetch(`https://api.cloudflare.com/client/v4/accounts/${account}/stream/live_inputs`,{method:"POST",headers:{"Authorization":`Bearer ${token}`,"Content-Type":"application/json"},body:JSON.stringify({meta:{name:title.trim()},recording:{mode:recording?"automatic":"off",timeoutSeconds:60}})});
const payload=await response.json();if(!response.ok||!payload.success)throw new Error(payload.errors?.[0]?.message||"Could not create Cloudflare live input.");
const input=payload.result;await db().collection("broadcasts").doc(input.uid).set({title:title.trim(),visibility:visibility==="public"?"public":"private",recording,status:"offline",createdAt:new Date().toISOString(),createdBy:admin.uid,cloudflareInputId:input.uid,rtmpsUrl:input.rtmps?.url||input.rtmps_url||null,playbackUid:input.uid});
send(res,200,{inputId:input.uid,rtmpsUrl:input.rtmps?.url||input.rtmps_url,streamKey:input.rtmps?.streamKey||input.rtmps?.stream_key||input.streamKey});
});
