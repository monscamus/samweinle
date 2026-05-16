import Seo from "@/components/Seo";
import Link from "next/link";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=1200&q=80",
    alt: "Editorial fashion scene",
  },
  {
    src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
    alt: "Cinematic film lighting",
  },
  {
    src: "https://images.unsplash.com/photo-1515263487990-61d2451092d4?auto=format&fit=crop&w=1200&q=80",
    alt: "Behind the scenes production",
  },
  {
    src: "https://images.unsplash.com/photo-1496307653780-42ee777d4833?auto=format&fit=crop&w=1200&q=80",
    alt: "Creative content editing workspace",
  },
  {
    src: "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?auto=format&fit=crop&w=1200&q=80",
    alt: "Video camera and film set",
  },
  {
    src: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=80",
    alt: "Moody cinematic frame",
  },
];

export default function Portfolio() {
  return (
    <main className="flex min-h-screen flex-col items-center gap-8 py-14 text-white animate-swipe-in">
      <div className="w-full max-w-4xl px-8 text-center">
        <h1 className="text-4xl sm:text-5xl">Sam Weinle Portfolio</h1>
        <p className="mt-6 text-lg sm:text-xl leading-relaxed">
          A scrollable selection of sample visuals that show mood, colour and storytelling in motion.
        </p>
        <p className="mt-6">
          <Link href="/" className="text-blue-200 underline">Back to home</Link>
        </p>
      </div>

      <section className="w-full max-w-6xl px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {galleryImages.map((image) => (
            <div key={image.src} className="overflow-hidden rounded-3xl bg-black/50 shadow-lg shadow-black/40">
              <img
                src={image.src}
                alt={image.alt}
                className="h-80 w-full object-cover transition duration-500 ease-out hover:scale-105"
              />
              <div className="p-4 text-sm sm:text-base text-white/90">{image.alt}</div>
            </div>
          ))}
        </div>
      </section>

      <Seo
        title="Sam Weinle Portfolio"
        description="Sample portfolio gallery for Sam Weinle."
        socialTitle="Sam Weinle - Portfolio"
        socialDescription="A scrollable showcase of sample imagery and visual mood boards."
        socialImage="/logo.jpg"
      />
    </main>
  );
}
