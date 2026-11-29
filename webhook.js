import {db,send} from "../lib/admin.js";
export default async function handler(req,res){
 if(req.method!=="POST")return send(res,405,{error:"Method not allowed"});
 // Configure Cloudflare Stream webhook delivery and verify its signature before enabling this endpoint publicly.
 // Until signature verification is configured, this endpoint deliberately refuses state changes.
 return send(res,501,{error:"Cloudflare webhook signature verification must be configured before accepting events."});
}
