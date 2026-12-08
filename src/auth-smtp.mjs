export function smtpOptions(env){
 const port=Number(env.SMTP_PORT);
 if(![465,587].includes(port)||!env.SMTP_HOST||!env.SMTP_USER||!env.SMTP_PASSWORD||!env.SMTP_FROM)throw new Error('SMTP configuration incomplete');
 return {host:env.SMTP_HOST,port,secure:port===465,requireTLS:true,auth:{user:env.SMTP_USER,pass:env.SMTP_PASSWORD},tls:{rejectUnauthorized:true,minVersion:'TLSv1.2'}};
}
export async function createMailer(env=process.env){
 const options=smtpOptions(env);
 const {default:nodemailer}=await import('nodemailer');
 const transport=nodemailer.createTransport(options);
 return {verify:()=>transport.verify(),send:({to,subject,text})=>transport.sendMail({from:env.SMTP_FROM,to,subject,text,disableFileAccess:true,disableUrlAccess:true})};
}
