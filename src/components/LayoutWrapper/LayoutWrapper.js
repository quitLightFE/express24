import styled from "styled-components";

const LayoutWrapper = styled.div`
  display: flex;
  min-height: 100vh;
  aside {
    width: 400px;
    padding: 32px 44px 0 34px;
    background-color: #fffced;
    box-shadow: 0px 4px 4px 0px #00000040;
    .logo {
      padding: 0 8px 0 12px;
      margin-bottom: 45px;
    }
    a {
      text-decoration: none;
    }
    ul {
      li a {
        cursor: pointer;
        &.active {
          background-color: #ffdc03a6;
          border-radius: 10px;
          p {
            font-weight: bold;
          }
        }
        img {
          padding: 10px;
          width: 48px;
        }
        p {
          color: #000000de;
        }
        span {
          font-size: 12px;
          color: #5e6366;
        }
      }
    }
  }
  main {
    flex: 1;
    min-height: 100vh;
    overflow-x: auto;
    &::-webkit-scrollbar {
      display: none;
    }
    header {
      height: 84px;
      display: flex;
      justify-content: space-between;
      padding: 5px;
      box-shadow: 0px 4px 4px 0px #00000040;
      button {
        padding: 15px;
      }
      .img-box {
        max-width: 212px;
        width: 100%;
        max-height: 74px;
        margin-right: -30px;
        img {
          width: 100%;
        }
      }
    }
    .content {
      padding: 55px 91px 0 45px;
      p {
        color: #5e6366;
        font-size: 12px;
      }
      .btn-group {
        a {
          max-width: 185px !important;
        }
      }
      textarea {
        resize: none;
      }
      .d-flex.justify-content-center:has(button) {
        button {
          min-width: 282px;
        }
      }
      .table-responsive::-webkit-scrollbar {
        height: 30px;
      }
    }
  }
`;
export default LayoutWrapper;
