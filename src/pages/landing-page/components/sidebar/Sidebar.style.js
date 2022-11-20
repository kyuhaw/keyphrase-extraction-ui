import styled from "styled-components";

export const SidebarComp = styled.section`
  width: 200px;
  .item {
    background-color: white;
    padding: 10px;
    display: flex;
    align-items: center;
    margin-bottom: 20px;
    cursor: pointer;
    img {
      width: 22px;
    }
    .title {
      font-size: 18px;
      font-weight: 500;
      margin-left: 10px;
    }
  }
`