import styled from "styled-components";

const FormWrapper = styled.form`
  background-color: rgba(239, 238, 217, 0.67);
  h4, label {
    text-shadow: 2px 2px 2px rgba(138, 138, 138, 0.33);
  }
  label {
    color: grey;
  }
  .mb-3 {
    input {
      &:focus {
        border: 1px solid rgba(222, 222, 222, 1);
      }
    }
    span {
      transform: translate(-50%, 0%);
      color: grey;
    }
  }
`;

export default FormWrapper;
