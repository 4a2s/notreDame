import { supabase } from "@/lib/supabase"

export async function POST(req: Request) {
  const formData = await req.formData()

  const slot_id = formData.get("slot_id")
  const user_name = formData.get("user_name")

  if (!slot_id || !user_name) {
    return new Response("Données invalides", { status: 400 })
  }

  const { error } = await supabase
    .from("bookings")
    .insert([
      {
        slot_id,
        user_name,
      },
    ])

  if (error) {
    return new Response("Erreur base de données", { status: 500 })
  }

  return Response.redirect(new URL("/calendrier", req.url))
}
