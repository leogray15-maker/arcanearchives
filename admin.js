import admin from "firebase-admin";
import Stripe from "stripe";
let app;
export function db(){
 if(!admin.apps.length){
  const privateKey=(process.env.FIREBASE_PRIVATE_KEY||"").replace(/\\n/g,"\n");
  admin.initializeApp({credential:admin.credential.cert({projectId:process.env.FIREBASE_PROJECT_ID,clientEmail:process.env.FIREBASE_CLIENT_EMAIL,privateKey})});
 }
 return admin.firestore();
}
export async function requireUser(req){
 const header=req.headers.authorization||"";
 if(!header.startsWith("Bearer ")) throw Object.assign(new Error("Sign in required"),{status:401});
 if(!admin.apps.length) db();
 return admin.auth().verifyIdToken(header.slice(7));
}
export async function requireAdmin(req){
 const user=await requireUser(req);
 const snap=await db().collection("admins").doc(user.uid).get();
 if(!snap.exists && user.email!==process.env.ADMIN_EMAIL) throw Object.assign(new Error("Admin access required"),{status:403});
 return user;
}
export async function requireMember(req){
 const user=await requireUser(req),snap=await db().collection("users").doc(user.uid).get(),data=snap.data()||{};
 if(!["active","trialing"].includes(data.membershipStatus)) throw Object.assign(new Error("An active membership is required"),{status:403});
 return user;
}
export function stripe(){return new Stripe(process.env.STRIPE_SECRET_KEY);}
export function send(res,status,body){res.status(status).json(body);}
export function method(req,expected){if(req.method!==expected)throw Object.assign(new Error("Method not allowed"),{status:405});}
export function handler(fn){return async(req,res)=>{try{await fn(req,res);}catch(e){send(res,e.status||500,{error:e.message||"Server error"});}};}
