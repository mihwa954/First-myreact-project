import styled from "styled-components";

function Buttons({ disabled }) {
  return (
    <ButtonWarpper>
      <Button>뒤로가기</Button>
      <Button>완료하기</Button>
      <Button>안볼란다</Button>
    </ButtonWarpper>
  );
}
//form의 mode는 onSubmit이다 그러다보니 모든 버튼들도 onSubmit타입이 되어버려서
//내가 구현하고싶지 않은 버튼에는 타입을 버튼으로 해준다
const ButtonWarpper = styled.div`
  display: flex;
  width: 976px;
  padding-top: 20px;
  justify-content: center;
  align-items: center;
  gap: 16.01px;
`;

const Button = styled.button`
  display: flex;
  padding: 16px 48px;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-radius: 9999px;
  background: #1c1c1c;
  border: none;
  cursor: pointer;
  &:hover {
    background: #45d8ed;
    color: #0e0e0e;
  }
  color: #ffffff;
`;

export default Buttons;
