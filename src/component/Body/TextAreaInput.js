import styled from "styled-components";

function TextAreaInput({}) {
  return <TextAreaInputst />;
}

const TextAreaInputst = styled.textarea`
  height: 100px;
  width: 900px;
  padding: 24px 24px 144px 24px;
  border-radius: 15px;
  background: #2c2c2c;

  resize: none;
  color: #ffffff;
  font-size: 20px;
  font-family: Inter;
  font-style: normal;
  line-height: 24px;
  &:focus {
    outline: none;
  }
  border: ${(props) => (props.$checkedErrors ? "1px solid #2BB7F2" : "none")};
`;

export default TextAreaInput;
