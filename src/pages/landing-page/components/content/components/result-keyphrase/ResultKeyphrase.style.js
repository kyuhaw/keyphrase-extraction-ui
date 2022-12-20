import styled from "styled-components";

export const ResultKeyphraseComp = styled.section`
  .result-container {
    background-color: white;
    width: 30vw;
    padding: 20px;
    text-align: center;

    @media (max-width: 768px) {
        width: 100%;
    }

    .header {
      .title {
        padding: 5px;
        font-weight: 600;
        font-size: 20px;
      }
    }
    .badge-container {
      margin: 20px 10px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 15px;
    }
  }
`