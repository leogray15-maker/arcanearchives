import {db,requireMember,send,handler} from "../lib/admin.js";
export default handler(async(req,res)=>{await requireMember(req);const snap=await db().collection("events").where("published","==",true).orderBy("startsAt","asc").get();send(res,200,{events:snap.docs.map(d=>({id:d.id,...d.data()}))});});
