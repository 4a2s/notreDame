import { supabase } from "@/lib/supabase"

export default async function Calendrier() {
  const { data: slots, error } = await supabase
    .from("slots")
    .select("*")
    .order("date", { ascending: true })

  if (error) {
    return <p>Erreur de chargement</p>
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Calendrier des permanences</h1>

      {slots?.length === 0 && <p>Aucun créneau disponible</p>}

      {slots?.map((slot) => (
        <div
          key={slot.id}
          style={{
            border: "1px solid #ccc",
            padding: 10,
            marginBottom: 10,
          }}
        >
          <p>
            <strong>{slot.date}</strong><br />
            {slot.heure_debut} → {slot.heure_fin}
          </p>

          <form action="/api/book" method="POST">
            <input type="hidden" name="slot_id" value={slot.id} />

            <input
              type="text"
              name="user_name"
              placeholder="Ton nom"
              required
              style={{ marginRight: 10 }}
            />

            <button type="submit">S'inscrire</button>
          </form>
        </div>
      ))}
    </div>
  )
}
