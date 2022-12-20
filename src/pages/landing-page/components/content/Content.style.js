import styled from "styled-components";

export const ContentComp = styled.section`
    display: flex;
    justify-content: center;
    column-gap: 30px;

    @media (max-width: 768px) {
        flex-direction: column;
        row-gap: 30px;
    }
`