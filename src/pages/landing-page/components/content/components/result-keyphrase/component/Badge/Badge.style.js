import styled from "styled-components";

const unigram = `
  color: #3FC579;
  background: #F1FCF6;
  border: 1px solid #D1F3DD;
`
const bigram = `
  color: #E07EB1;
  background: #FDEAF2;
  border: 1px solid #F1E0E6;
`
const trigram = `
  color: #0088FF;
  background: #F0F8FF;
  border: 1px solid #CFE8FF;

`

export const BadgeComp = styled.section`
  .badge {
    display: flex;
    justify-content: center;
    width: auto;
    border-radius: 5px;
    padding: 8px 20px;
    font-weight: 500;
    font-size: 14px;
    width: auto;
  ${props => props.type === "unigram" ? unigram : 
    props.type === "bigram" ? bigram : 
    props.type === "trigram" ? trigram : ""}
  }
`