//Characters Type for use in App
//Mohammed Abaherah CS391
//September 27, 2025
export type Character = {
    mal_id:number,
    name:string,
    image_url:string,
    japaneseVA?: string; //if the character has a japanese va
}

export type JikanCharacterResponse = {
    data: Array<{
        character: {
            mal_id: number;
            name: string;
            images: {
                jpg: { image_url: string };
                webp: { image_url: string };
            };
        };
        voice_actors: Array<{
            person: { name: string };
            language: string;
        }>;
    }>;
};
//The API is unlike rickandmorty's and the characters are more hidden within the data- therefore ChatGPT told me I must
//include this as awell