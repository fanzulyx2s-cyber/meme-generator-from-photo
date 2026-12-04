import Image from "next/image";
import Link from "next/link";
import { createPageMetadata } from "@/lib/metadata";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata = createPageMetadata({ title: "Photo Meme Examples", description: "Explore funny photo meme ideas for pets, friends, celebrations and work.", path: "/examples" });

const examples = [
  { image: "christmas-gift.webp", category: "HOLIDAY", title: "The unexpected gift", description: "Turn a holiday surprise into a joke your friends will remember.", alt: "Friends laughing at a surprising Christmas gift" },
  { image: "corgi.webp", category: "PETS", title: "A very good listener", description: "Give your pet's personality a punchline.", alt: "Corgi wearing sunglasses with a funny caption" },
  { image: "group-selfie.webp", category: "FRIENDS", title: "The group selfie", description: "When getting everyone to look at the camera takes just one more try.", alt: "Friends taking a group selfie with a funny caption" },
  { image: "meeting.webp", category: "WORK", title: "Nodding along", description: "For the meeting where you pretend everything makes sense.", alt: "Fictional person nodding along in a meeting", generated: true },
  { image: "birthday.webp", category: "CELEBRATIONS", title: "A little birthday surprise", description: "Make a sweet moment even more memorable with a playful caption.", alt: "Couple celebrating with a small birthday cake" },
  { image: "quick-question.webp", category: "WORK", title: "One quick question", description: "The message that arrives just as you're about to log off.", alt: "Fictional office worker reacting to a last-minute question", generated: true },
];

const tutorialSteps = [
  { title: "Choose your photo", text: "In the editor, select Choose image and pick a JPG, PNG or WEBP from your device.", alt: "The Choose image button in the meme editor" },
  { title: "Optionally try AI captions", text: "After choosing a photo, select Generate AI Captions to get ideas. Review the photo-processing notice and select Continue With AI if you agree. You can also write your own text or use a preset instead.", alt: "A kitten photo in the editor and the Generate AI Captions button" },
  { title: "Choose a style and generate", text: "If using AI, choose a caption style, complete the human verification when prompted, and select Generate 5 Captions.", alt: "AI caption style choices, human verification and Generate 5 Captions button" },
  { title: "Pick a caption", text: "Review the suggestions and select Use This Caption on the one you like. You can edit the text afterwards.", alt: "A list of suggested captions with the Use This Caption button" },
  { title: "Add stickers", text: "Choose an emoji or a seasonal sticker, then position, resize or rotate it in the preview. You can add as many as suit your picture.", alt: "Emoji and seasonal sticker choices in the editor" },
  { title: "Preview and download", text: "Check your photo, text and stickers in the live preview, then select Download PNG. The free version includes two watermarked PNG exports per browser.", alt: "The finished kitten meme and Download PNG button" },
];

export default function ExamplesPage() {
  return <div className="min-h-screen bg-[#fff6e8] text-zinc-950"><SiteHeader /><main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
    <div className="rounded-[2.5rem] bg-gradient-to-br from-[#fff7e8] via-[#ffe7ef] to-[#dff7ff] p-6 md:p-10">
      <p className="inline-flex rounded-full bg-[#d8ff63] px-4 py-2 text-xs font-black uppercase tracking-widest">Meme inspiration</p>
      <h1 className="mt-5 max-w-3xl text-4xl font-black tracking-tight md:text-6xl">Real ideas for your next photo meme</h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-zinc-700">From pets and parties to the daily work grind, see what a photo, a caption and a little personality can make.</p>
      <Link href="/#generator" className="mt-6 inline-flex rounded-full bg-zinc-950 px-6 py-3 font-bold text-white">Create your own meme</Link>
    </div>
    <div className="mt-10 flex flex-wrap items-end justify-between gap-3"><div><p className="text-sm font-bold uppercase tracking-widest text-zinc-500">Find your moment</p><h2 className="mt-2 text-3xl font-black">Photo meme examples</h2></div><p className="text-sm text-zinc-600">Example images are shown in full so captions stay readable.</p></div>
    <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{examples.map((example) => <article key={example.image} className="overflow-hidden rounded-[2rem] border border-black/10 bg-white shadow-sm">
      <Image src={`/assets/case-gallery/${example.image}`} alt={example.alt} width={1000} height={1000} sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="aspect-square w-full object-contain" />
      <div className="p-5"><p className="text-xs font-black tracking-widest text-zinc-500">{example.category}</p><h3 className="mt-2 text-xl font-black">{example.title}</h3><p className="mt-2 min-h-12 text-zinc-600">{example.description}</p>{example.generated && <p className="mt-2 text-sm text-zinc-500">AI-generated example featuring a fictional person.</p>}<Link href="/#generator" className="mt-5 inline-flex rounded-full bg-zinc-950 px-5 py-3 text-sm font-bold text-white">Make your own meme</Link></div>
    </article>)}</div>
    <section className="mt-12 rounded-[2rem] bg-[#dff7ff] p-6 md:p-8" aria-labelledby="how-to-create">
      <p className="text-sm font-black uppercase tracking-widest text-zinc-600">Simple to make</p>
      <h2 id="how-to-create" className="mt-2 text-2xl font-black md:text-3xl">Make your own meme in three steps</h2>
      <ol className="mt-6 grid gap-4 md:grid-cols-3">
        {[
          { number: "01", title: "Choose a photo", text: "Select a JPG, PNG or WEBP image from your device." },
          { number: "02", title: "Make it funny", text: "Add your own top and bottom text, then place an emoji or sticker." },
          { number: "03", title: "Preview and download", text: "Choose a format, check your meme and download it as a PNG." },
        ].map((step) => <li key={step.number} className="rounded-3xl border border-black/10 bg-white p-5 shadow-sm"><span className="inline-flex rounded-full bg-[#ffde59] px-3 py-1 text-sm font-black">{step.number}</span><h3 className="mt-4 text-xl font-black">{step.title}</h3><p className="mt-2 leading-7 text-zinc-700">{step.text}</p></li>)}
      </ol>
      <Link href="/#generator" className="mt-6 inline-flex rounded-full bg-zinc-950 px-6 py-3 font-bold text-white">Start creating</Link>
    </section>
    <section className="mt-8 rounded-[2rem] border border-black/10 bg-white p-6 md:p-8" aria-labelledby="illustrated-guide">
      <p className="text-sm font-black uppercase tracking-widest text-zinc-600">Illustrated walkthrough</p>
      <h2 id="illustrated-guide" className="mt-2 text-2xl font-black md:text-3xl">See how to make a photo meme</h2>
      <p className="mt-3 max-w-3xl leading-7 text-zinc-700">Follow this example from photo to finished meme. AI captions are optional; you can create a meme with your own words too. The screenshots show a watermark-free Creator example; free exports include a watermark.</p>
      <ol className="mt-6 space-y-8">
        {tutorialSteps.map((step, index) => <li key={step.title} className="overflow-hidden rounded-3xl border border-black/10 bg-[#fffaf2]">
          <div className="p-5 sm:p-6"><span className="inline-flex rounded-full bg-[#ffde59] px-3 py-1 text-sm font-black">{String(index + 1).padStart(2, "0")}</span><h3 className="mt-3 text-xl font-black">{step.title}</h3><p className="mt-2 max-w-3xl leading-7 text-zinc-700">{step.text}</p></div>
          <a href={`/assets/how-to/step-${index + 1}.webp`} target="_blank" rel="noopener noreferrer" aria-label={`Open larger image: ${step.alt}`} className="block border-t border-black/10 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-[-4px] focus-visible:outline-black"><Image src={`/assets/how-to/step-${index + 1}.webp`} alt={step.alt} width={1445} height={945} sizes="(min-width: 1280px) 1150px, 95vw" className="h-auto w-full" /></a>
          <p className="px-5 py-3 text-sm text-zinc-600">Select the image to view it larger.</p>
        </li>)}
      </ol>
      <Link href="/#generator" className="mt-6 inline-flex rounded-full bg-zinc-950 px-6 py-3 font-bold text-white">Try it yourself</Link>
    </section>
    <section className="mt-8 rounded-[2rem] border border-black/10 bg-white p-6 md:p-8" aria-labelledby="example-ideas">
      <h2 id="example-ideas" className="text-2xl font-black">Try these ideas with your own photo</h2>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <article className="rounded-3xl bg-[#fff7e8] p-5"><h3 className="text-lg font-black">Meeting reaction</h3><p className="mt-2 leading-7 text-zinc-700">Choose a reaction photo, try “ME IN THE MEETING” and “NODDING LIKE I GET IT”, then place a small 🤔 sticker beside the person.</p></article>
        <article className="rounded-3xl bg-[#fce9f2] p-5"><h3 className="text-lg font-black">Funny pet moment</h3><p className="mt-2 leading-7 text-zinc-700">Choose a pet photo, give its expression a punchline and add a sticker without covering its face.</p></article>
      </div>
      <p className="mt-4 text-sm text-zinc-600">These are ideas to recreate in the editor. Open it and upload your own photo to get started; these examples are not one-click templates.</p>
    </section>
  </main><SiteFooter /></div>;
}
