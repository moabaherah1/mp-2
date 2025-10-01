//App.tsx
//Mohammed Abaherah CS391
//September 27, 2025
import styled from "styled-components";
import CharactersContainer from "./components/CharactersContainer.tsx";

const ParentDiv = styled.div`
    width: 80vw;
    margin: auto;
    border: 5px #2e2723 solid;
`;

export default function App() {
    return (
        <ParentDiv>
            <CharactersContainer />
        </ParentDiv>
    );
}
