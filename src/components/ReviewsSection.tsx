import { Star } from "lucide-react";
import { useTranslation } from "react-i18next";
import avatar1 from "@/assets/imgi_124_658889553_17951578347104490_2861509184624532403_nfull.jpg";
import avatar2 from "@/assets/imgi_39_IMG_5440_cleanup-rkibdvc5wke9femm3wvhb8r7nxokmxm4wqe6qzozog.png";
import avatar3 from "@/assets/imgi_45_IMG_1193_cleanup-qk8d9xe72sm7d0uhr1k3wq6h1hwhvoego73nwa3b8g.png";
import avatar4 from "@/assets/imgi_46_IMG_5289-e1774199063631-rkw4xifexc2zgkywpbh22awk9phcp7l874kgshxaqo.png";

const ReviewsSection = () => {
  const { t } = useTranslation();

  const reviews = [
    {
      name: "Alfredo R.",
      text: t("reviews.r1"),
      avatar: avatar1,
    },
    {
      name: "Angelo P.",
      text: t("reviews.r2"),
      avatar: avatar2,
    },
    {
      name: "Charles P.",
      text: t("reviews.r3"),
      avatar: avatar3,
    },
    {
      name: "Marvin G.",
      text: t("reviews.r4"),
      avatar: avatar4,
    },
  ];

  return (
    <section className="bg-white px-4 py-24 text-[#333] md:px-6 xl:px-10">
      <div className="container mx-auto">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.35em] text-[#d3ad57]">{t("reviews.title")}</p>
          <h2 className="text-4xl font-bold uppercase tracking-[-0.03em] text-[#333] md:text-5xl lg:text-6xl">
            {t("reviews.subtitle")}
          </h2>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {reviews.map((review) => (
            <div key={review.name} className="group rounded-[32px] border border-[#e8dfd1] bg-[#fdfaf3] p-8 transition-all hover:border-[#d3ad57] hover:bg-white hover:shadow-xl">
              <div className="flex gap-1 text-[#d3ad57] mb-6">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="text-[15px] leading-relaxed text-[#655f58]">“{review.text}”</p>
              <div className="mt-8 flex items-center gap-4">
                <img src={review.avatar} alt={review.name} className="h-12 w-12 rounded-full object-cover border border-[#e8dfd1]" />
                <p className="text-sm font-bold uppercase tracking-[0.12em] text-[#333]">{review.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
