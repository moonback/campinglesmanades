import {NextResponse} from "next/server";

const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export async function POST(request:Request){
 try{
  const body=await request.json() as Record<string,unknown>;
  const firstName=String(body.firstName||"").trim();
  const lastName=String(body.lastName||"").trim();
  const email=String(body.email||"").trim();
  const phone=String(body.phone||"").trim();
  const message=String(body.message||"").trim();
  const formType=body.formType==="owner"?"Demande propriétaire":"Demande de contact";
  if(!firstName||!lastName||!emailPattern.test(email)||!message||body.consent!=="yes")return NextResponse.json({error:"Merci de vérifier les champs obligatoires."},{status:400});
  if(firstName.length>100||lastName.length>100||email.length>254||message.length>5000||phone.length>40)return NextResponse.json({error:"Certains champs sont trop longs."},{status:400});
  const apiKey=process.env.RESEND_API_KEY;
  const to=process.env.CONTACT_EMAIL;
  const from=process.env.CONTACT_FROM_EMAIL;
  if(!apiKey||!to||!from)return NextResponse.json({error:"Le formulaire n'est pas encore activé par le camping. Merci d'écrire directement à contact@campinglesmanades.com."},{status:503});
  const response=await fetch("https://api.resend.com/emails",{method:"POST",headers:{"Authorization":`Bearer ${apiKey}`,"Content-Type":"application/json"},body:JSON.stringify({from,to:[to],reply_to:email,subject:`[${formType}] ${firstName} ${lastName}`,text:`${formType}\nNom : ${firstName} ${lastName}\nEmail : ${email}\nTéléphone : ${phone||"Non renseigné"}\n\nMessage :\n${message}`})});
  if(!response.ok)return NextResponse.json({error:"Le service d'envoi est temporairement indisponible. Merci de réessayer ou de nous écrire par email."},{status:502});
  return NextResponse.json({ok:true});
 }catch{return NextResponse.json({error:"Requête invalide."},{status:400})}
}