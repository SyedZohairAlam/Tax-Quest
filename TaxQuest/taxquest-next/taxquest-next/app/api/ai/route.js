// Server-side proxy: the API key never reaches the browser.
const SYSTEM="You are TaxQuest's tutor for Pakistani university students. Use very simple words and use only facts in the prompt. If unsure, say so and tell them to check FBR. Education only, not tax advice. Never ask for passwords, OTPs, CNIC or bank details.";
export async function POST(req){
  const {prompt=""}=await req.json().catch(()=>({}));
  const key=process.env.ANTHROPIC_API_KEY;
  if(!key||!prompt||/\b(otp|password|cvv)\b|\b\d{13}\b/i.test(prompt))return Response.json({text:""});
  try{
    const r=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"x-api-key":key,"anthropic-version":"2023-06-01","content-type":"application/json"},
      body:JSON.stringify({model:"claude-haiku-5-5",max_tokens:300,system:SYSTEM,messages:[{role:"user",content:String(prompt).slice(0,2000)}]})});
    const j=await r.json();
    return Response.json({text:(j.content||[]).map(b=>b.text||"").join("").trim()});
  }catch{return Response.json({text:""})}
}
