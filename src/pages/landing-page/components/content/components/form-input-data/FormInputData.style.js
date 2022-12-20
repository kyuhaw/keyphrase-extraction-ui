import styled from "styled-components";

export const FormInputDataComp = styled.section`
  .form-container {
    background-color: white;
    width: 50vw;
    padding: 20px;
    margin-bottom: 30px;

    @media (max-width: 768px) {
        width: 100%;
    }

    .header {
      .title {
        text-align: center;
        margin-bottom: 10px;
        font-weight: 600;
        font-size: 20px;
      }
    }
    .form {
      padding: 20px;
      .form-group {
        font-weight: 500;
        font-size: 16px;
        margin-bottom: 18px;
        textarea {
          font-family: 'Rubik', sans-serif;
          line-height: 25px;
          width: 100%;
          max-width: 100%;
          min-width: 100%;
          height: 250px;
          min-height: 250px;
          padding: 10px;
          background: #F5F7FB;
          border-radius: 5px;
          border: none;
        }
        textarea:focus {
          outline: none;
        }
        input[type=text] {
          font-family: 'Rubik', sans-serif;
          width: 100%;
          height: 50px;
          padding: 10px;
          background: #F5F7FB;
          border-radius: 5px;
          border: none;
        }
        input:focus {
          outline: none;
        }
      }
      .button {
        display: flex;
        justify-content: flex-end;
        .btn {
          background: linear-gradient(180deg, #33B973 0%, #30BE70 100%);
          border: none;
          color: white;
          font-weight: 500;
          font-size: 14px;
          border-radius: 5px;
          width: 170px;
          height: 40px;
          cursor: pointer;
        }
      }
      .error {
        color: red;
        font-size: 14px;
        font-weight: 400;
      }
    }
  }
`