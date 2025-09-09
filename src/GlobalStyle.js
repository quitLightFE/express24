import { createGlobalStyle } from "styled-components";

const GlobalStyle = createGlobalStyle`
#root {
    width: 100%;
}
  body {
    font-family: "Poppins", sans-serif;
  }
  .primary-color {
    color: #F3AA18 !important;
  }
  .primary-btn {
    background-color: #FFEC00 !important;
    font-weight: bold;
    box-shadow: 0px 4px 4px 0px #00000040 !important;
  }
  .primary-bg {
    background-color: #FFEC00 !important;
  }
  .btn-lg {
      /* max-width: 282px !important;
      width: 50%; */
      width: min(50%, 282px) !important;
  }
  th,td {
      white-space: nowrap;
      min-width: 42px;
      vertical-align: text-bottom;
      text-overflow: ellipsis;
      min-height: 40px;
  }
`;

export default GlobalStyle;
