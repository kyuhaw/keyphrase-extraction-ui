import styled from "styled-components";

export const DetailComp = styled.section`
  .detail {
    background-color: white;
    padding: 30px 40px;
    margin-bottom: 50px;
    width: 60vw;
    .title-header {
      text-align: center;
      font-weight: 600;
      font-size: 20px;
      margin-bottom: 10px;
    }
    .content {
      ul {
        padding-left: 15px;
        li {
          font-size: 14px;
        }
      }
      .title {
        font-weight: 600;
        font-size: 18px;
        margin: 20px 0 10px;
      }
      .desc {
        font-size: 14px;
        text-align: justify;
      }
      .section-result {
        .title {
          margin-bottom: 0;
        }
        .caption {
          font-size: 12px;
          color: #9e9e9e;
          line-height: 10px;
          margin-bottom: 15px;
        }
        /* .group-result { */
          /* display: flex; */
          /* column-gap: 100px; */
        /* } */
      }
    }
    .badge {
      color: red;
    }
  }
`