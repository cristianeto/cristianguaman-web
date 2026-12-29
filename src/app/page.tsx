import { placeholder } from "@/content/placeholder";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">{placeholder.en}</h1>
      <p lang="es" className="text-muted-foreground text-lg">
        {placeholder.es}
      </p>
    </main>
  );
}
