import styled from "styled-components";

// export const INPUT_TYPE = {
//   TEXT: "text",
//   TEXT_AREA: "textarea",
// };

function TextInput({}) {
  return <TextInputSt />;
}

const TextInputSt = styled.input`
  height: 20px;
  width: 400px;
  display: inline-grid;
  row-gap: 40px;
  border-radius: 15px;
  color: #ffffff;
  background: #2c2c2c;
  padding: 18px 18px;

  font-family: Inter;
  font-style: normal;
  &:focus {
    outline: none;
  }
  line-height: 24px;
  border: ${(props) => (props.$checkedErrors ? "1px solid #2BB7F2" : "none")};
`;

export default TextInput;
