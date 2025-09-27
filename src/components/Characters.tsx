//Characters Typescript Styling
//Mohammed Abaherah CS391
//September 27, 2025
import styled from "styled-components";
import type {Character} from "../interfaces/Characters.ts";

const AllCharsDiv=styled.div`
    display: flex;
    flex-flow: row wrap;    
    justify-content: space-evenly;
    background-color: #58c29e ;
`;

const SingleCharDiv=styled.div`
    display: flex;
    flex-direction: column;   
    justify-content: center;
    max-width: 30%;
    padding: 2%;
    margin: 1%;
    background-color: #7c3a43;
    color: cornflowerblue;
    border: green;
    font: italic small-caps bold calc(2px + 1vw) Papyrus, fantasy;
    text-align: center;
`;

export default function Characters({data}:{ data:Character[] } ){

    return (
        <AllCharsDiv>
            {
                data.map((char) =>
                    <SingleCharDiv key={char.mal_id}>
                        <h3>{char.name}</h3>
                        <img src={char.image_url} alt={char.name} />
                        {char.japaneseVA && <p>Japanese VA: {char.japaneseVA}</p>}
                    </SingleCharDiv>
                )
            }
        </AllCharsDiv>
    );
}