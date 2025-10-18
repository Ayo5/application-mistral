"use client";

import { PlaceholdersAndVanishInput } from "@/components/ui/placeholders-and-vanish-input";

export default function Home() {

  const placeholder = [
    "Quelle est le meilleur restaurant autour de moi ?",
    "Une recette simple à préparer ?",
    "Apprendre le néerlandais ? "
  ]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => console.log(e.target.value);
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => console.log("envoyé");
  return (
    <>
      <div className="h-[40rem] flex flex-col justify-center  items-center px-4">
        <h2 className="mb-10 sm:mb-20 text-xl text-center sm:text-5xl dark:text-white text-black">
          Demandez à Biko
        </h2>
        <PlaceholdersAndVanishInput
          placeholders={placeholder}
          onChange={handleChange}
          onSubmit={onSubmit}
        />
      </div>
    </>
  );
}
