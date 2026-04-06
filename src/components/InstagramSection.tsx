import { Instagram } from "lucide-react";
import { useTranslation } from "react-i18next";
import img1 from "@/assets/imgi_24_IMG_5493_cleanup-rki9x3oc8e5rnh9z8lqgu24n47rrin4lzjxvurxmzk.png";
import img2 from "@/assets/imgi_25_IMG_5459_cleanup-qq80o1gw5gk61bhfi82qfw0qao525s0nk81fot6d9c.webp";
import img3 from "@/assets/imgi_27_IMG_5453_cleanup-rki8jzlx50xf0ym70vh81yalqfucbz5i8gtk5ar63k.png";

const instagramPosts = [
  { id: 1, image: img1 },
  { id: 2, image: img2 },
  { id: 3, image: img3 },
  { id: 4, image: img1 },
  { id: 5, image: img2 },
  { id: 6, image: img3 },
];

const InstagramSection = () => {
  const { t } = useTranslation();

  return (
    <section className="bg-white px-4 py-24 text-[#333] md:px-6 xl:px-10">
      <div className="container mx-auto">
        <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">
          <div className="max-w-xl text-left">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.35em] text-[#d3ad57]">Stay connected</p>
            <h2 className="text-4xl font-bold uppercase tracking-tight text-[#333] md:text-5xl lg:text-6xl">
              Follow Us on
              <span className="block text-[#d3ad57]">Instagram</span>
            </h2>
            <p className="mt-6 text-[15px] leading-relaxed text-[#655f58] md:text-base">
              Get the latest updates, see our newest arrivals, and join the community of luxury car enthusiasts in Kyiv. Tag us for a chance to be featured!
            </p>
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#d3ad57] px-8 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-white transition hover:bg-[#c49b46]"
            >
              <Instagram className="h-4 w-4" />
              Follow Now
            </a>
          </div>

          <div className="grid w-full grid-cols-2 gap-4 sm:grid-cols-3 lg:w-1/2">
            {instagramPosts.map((post) => (
              <div key={post.id} className="group relative aspect-square overflow-hidden rounded-[24px] border border-[#e8dfd1]">
                <img 
                  src={post.image} 
                  alt="Instagram post" 
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" 
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity group-hover:opacity-100">
                  <Instagram className="h-8 w-8 text-white" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default InstagramSection;
