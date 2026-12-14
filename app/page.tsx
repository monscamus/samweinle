import Seo from "@/components/Seo";
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col place-items-center gap-4 pt-20 text-white">
      <h1 className="sam-title text-3xl">Fade to Sam Weinle</h1>
      <p className="pt-12 mt-14">
        Sam Weinle is a video editor and visual storyteller, educated at Norwich University of the Arts. His work is shaped by atmosphere, detail, and a taste for the darker edge of the frame.
      </p>

      <p className="pt-6">
        Across fashion, film, social-first content, and esports, he creates distinctive work with a strong sense of mood and narrative.
      </p>

      <p className="pt-6">
        From the first assembly and rough cut through colour grading and final delivery, Sam brings care and precision to every stage of the edit.
      </p>

      <p className="pt-6">
        Explore a selection of his visual work in the <Link href="/portfolio" className="text-blue-200 underline">portfolio</Link>.
      </p>

      <p className="pt-6">
        For commissions and collaborations, find Sam on <Link target="_insta" href="https://www.instagram.com/sam.weinle/">Instagram <span className="text-blue-200">@sam.weinle</span></Link> or visit his <Link target="_linktree" href="https://linktr.ee/weirdodotexe">Linktree <span className="text-blue-200">here</span></Link>.
      </p>
      <Seo
        title="Sam Weinle"
        description="Video editor and visual storyteller creating atmospheric work for fashion, film, social media, and esports."
        socialTitle="Sam Weinle - Video Editor"
        socialDescription="Atmospheric edits, considered colour, and stories from the darker edge of the frame."
        socialImage={"/logo.jpg"}
      />
    </main>
  );
}
