import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { supabase } from "@/lib/nova-supabase";
import { useI18n } from "@/i18n/I18nProvider";

type Review = { id: string; author_name: string | null; note: number; commentaire: string | null; created_at: string };

/** Les 3 derniers avis acceptés, lus en direct dans la base. */
export function HomeLatestReviews() {
  const { lang } = useI18n();
  const [reviews, setReviews] = useState<Review[]>([]);
  useEffect(() => {
    let active = true;
    supabase
      .from("avis")
      .select("id,author_name,note,commentaire,created_at")
      .eq("status", "approved")
      .not("commentaire", "is", null)
      .neq("commentaire", "")
      .order("created_at", { ascending: false })
      .limit(3)
      .then(({ data }) => {
        if (active && data) setReviews(data as Review[]);
      });
    return () => {
      active = false;
    };
  }, []);
  if (!reviews.length) return null;
  const fmt = new Intl.DateTimeFormat(lang === "en" ? "en-GB" : "fr-FR", { day: "numeric", month: "long", year: "numeric" });
  return (
    <div className="mt-8 grid gap-4 md:grid-cols-3">
      {reviews.map((r) => (
        <article key={r.id} className="flex h-full flex-col rounded-[18px] border-2 border-[#e0b866] bg-[#05090d] p-5">
          <div className="flex items-center gap-1" aria-label={`${r.note} étoiles sur 5`}>
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} className={`h-4 w-4 ${s <= r.note ? "fill-[#e0b866] text-[#e0b866]" : "text-white/30"}`} aria-hidden="true" />
            ))}
          </div>
          <p className="mt-4 flex-1 text-sm leading-relaxed text-white/80">“{r.commentaire}”</p>
          <div className="mt-5 border-t border-[#e0b866]/30 pt-4">
            <p className="font-semibold text-white">{r.author_name?.trim() || "Client"}</p>
            <p className="mt-1 text-xs text-white/50">{fmt.format(new Date(r.created_at))}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
