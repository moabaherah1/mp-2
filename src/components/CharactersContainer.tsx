//CharactersContainer.tsx
//Mohammed Abaherah CS391
//September 27, 2025
import { useEffect, useState } from "react";
import type { Character, JikanCharacterResponse } from "../interfaces/Characters.ts";
import Characters from "./Characters.tsx";

export default function CharactersContainer() {
    const [data, setData] = useState<Character[]>([]);

    useEffect(() => {
        async function fetchData() {
            const rawData = await fetch("https://api.jikan.moe/v4/anime/38000/characters");
            const actualData: JikanCharacterResponse = await rawData.json();

            const characters: Character[] = actualData.data.map((item) => ({
                mal_id: item.character.mal_id,
                name: item.character.name,
                image_url: item.character.images.jpg.image_url,
                japaneseVA: item.voice_actors.find((va) => va.language === 'Japanese')?.person.name,
            }));
            //     I searched on ChatGPT how to include specifically japanese voice actors because I thought
            //     that was cool but didn't know how to search for japanese specifcally so they told me to use this

            setData(characters);
        }
        fetchData()
            .then(() => console.log("everything is good"))
            .catch((e) => console.log("this error: " + e + " occurred"));
    }, [data.length]);

    return <Characters data={data} />;
}
