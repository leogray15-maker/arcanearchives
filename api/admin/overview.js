import {db,requireAdmin,send,handler} from "../lib/admin.js";
export default handler(async(req,res)=>{await requireAdmin(req);const [u,b]=await Promise.all([db().collection("users").count().get(),db().collection("broadcasts").count().get()]);send(res,200,{memberCount:u.data().count,broadcastCount:b.data().count});});
