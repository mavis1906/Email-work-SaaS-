import { Resend } from "resend";
import { supabase } from "../../../lib/supabase";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  const { email, subject, message, id } = await req.json();

  await resend.emails.send({
    from: "onboarding@resend.dev",
    to: email,
    subject,
    html: `<p>${message}</p>`
  });

  await supabase
    .from("leads")
    .update({ status: "Contacted" })
    .eq("id", id);

  return Response.json({ success: true });
}