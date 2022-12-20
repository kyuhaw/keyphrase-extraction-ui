import styled from "styled-components";

export const HeaderComp = styled.section`
    background-color: white;
    .logo-container {
    height: 80px;
    display: flex;
    justify-content: center;
    align-items: center;
    img {
      width: 50px;
    }
    .title {
      font-size: 23px;
      font-weight: 600;
      margin-left: 15px;
      @media (max-width: 768px) {
          font-size: 18px;
      }
    }
  }
`