import { supabase } from "../../../lib/supabase";

export async function GET() {
  const { data } = await supabase
    .from("leads")
    .select("*")
    .order("created_at", { ascending: false });

  return Response.json(data);
}

export async function POST(req: Request) {
  const body = await req.json();

  const { data } = await supabase.from("leads").insert([
    {
      company: body.company,
      email: body.email,
      notes: body.notes,
      status: "Not Contacted"
    }
  ]);

  return Response.json(data);
}