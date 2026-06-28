import TextInput from "./TextInput";
import TextAreaInput from "./TextAreaInput";
import styled from "styled-components";
import Buttons from "./Buttons";

import { useForm } from "react-hook-form";

//이제 모든 입력창들을 다 만들었고 버튼도 만들었다 그럼 이제는 기능을 넣어야한다
//내가 구현하고 싶은 기능은
//먼저는 사용자의 입력창에 값이 있는지 없는지를 확인해야한다
//만약에 사용자 입력창에 값이 없다면, 가입완료 버튼을 눌렀을 때, 값이 없는 입력창에는
//테두리가 쳐지면서 값이 없다는 것을 사용자에게 알려준다
//그러면 먼저는 입력창에 값이 있는지 없는지를 알아볼 수 있는 기억 저장소를 만들어야한다
//그 다음 그 기억저장소에 있는 값들이 있는지 없는지를 확인 할 수 있도록 에러 저장소를 만들어야한다
//input에 value값으로 useState의 훅을 넣어주었다 그 이유는 사용자가 입력한 값을 inputValueObject가 기억을하고 밷어내기 때문이다
//그러면 그 값에 따라서 onChange가 적용이 되면서 값을 변경시켜 줘야한다

// const [inputValueObject, setinputValueObject] = useState({
//   name: "",
//   age: "",
//   intro: "",
// });

// const [value, setvalue] = useState({
//   name: "",
//   age: "",
//   intro: "",
// });

//여기서는 input들이 들어오는 값을 저장해주는 저장소이다

//바뀌었을때
//onUserInfoChanged
// const change = (e) => {
//   const { name, value } = e.target;
//   setvalue((prev) => ({
//     ...prev,
//     [name]: value,
//   }));
// };

//이곳은 입력창에 값이 들어오면 그 값을 바꾸는 역할을 한다
//근데 왜 value와 onchange가 같이 있어야하는걸까?
//그 이유는 먼저는 리액트는 모든 데이터를 렌더링을 한번 할 때 초기화 시킨다
//그런데 개발을 할 때 데이터를 저장해서 그 데이터를 가지고 가공을 하고싶을 때가 있다
//그럴때 useState를 사용하는데
//input에 사용할 때에는 먼저는 입력창에 어떤 값이 들어오면 onchange를 통해서 변경된 값을 알려준다 그 다음 onChange안에 있는 함수가 발동이 된다
//그 다음으로 기억저장소인 useState에 값이 저장되게 되고
//저장소에 값이 들어오면 리액트가 화면을 그리는데 이때 value에 그 값을 보여주는 것이다
//그렇다면,!! 에러를 발견해서 상태만 바꿔주면 되는데 왜 굳이 value값을 바꾸도록 해야하는걸까??
//내가 만들고 싶은 기능은 버튼을 누를 때!이다 그리고 입력창에 값이 없다면,
//값이 없는 입력창의 상태가 변하는 것이다
//그렇다면 리액트는 한번 렌더링이 되면 다 초기화가 되버리고
//사용자가 입력창에 뭔가를 입력하면 그 즉시 초기화가 되버린다
//결국 사용자가 데이터를 입력했는지 안했는지 모르는 상태에서 버튼을 누르니 그냥 에러가 나는 격이 되는것이다
//그래서 사용자가 입력을 했을 때! 그 값을 변경하고 저장하는 저장소가 있어야
//에러를 확인할 수 있는 것이다
//즉 리액트는 저장소에 들어있는 값을 진짜 데이터로 믿는다!!

// const [errorStatusObject, seterrorStatusObject] = useState({
//   name: false,
//   age: false,
//   intro: false,
// });
//여기는 에러를 확인서켜주는 검문소이다
//각각의 입력창이 true가 되면 에러가 생긴다

// const handleSubmit = () => {
//   console.log("ㅇㅇㅇ");
//   const checkedErrorsStatus = {
//     name: value.name === "",
//     age: value.age === "",
//     intro: value.intro === "",
//   };
//   seterrorStatusObject(checkedErrorsStatus);
// };

//form태그를 사용해서 입력창을 조금 바꿔보자
//1. 사용자가 입력을한다
//2. 각각의 입력창에는 글자수 제한이 있다
//3. 사용자가 입력창에 값을 입력하고 완료하기 버튼을 누른다
//4. 만약에 입력창에 값이 없다면, 값이 없는 입력창에는 파란색 테두리가 씌워진다
//5. 하지만 모든 값을 올바르게 입력을 했다면, 완료하기 버튼을 눌렀을 때, 제출이 완료되었습니다 라는 안내 멘트 창이 띄워지면서 모든 값들이 초기화가 된다

function Form() {
  return (
    <FormWrapper>
      <Row>
        <InputGroup>
          <Label>이름</Label>
          <TextInput
          //string 은 비용이 비쌈 (만들때도, 삭제할때도, 비교할때도) 그래서 int 형으로 비교하는게 좋음
          />
        </InputGroup>

        <InputGroup2>
          <Label>나이</Label>
          <TextInput />
        </InputGroup2>
      </Row>

      <InputGroup>
        <Label>소개</Label>
        <TextAreaInput />
      </InputGroup>
      <Buttons />
    </FormWrapper>
  );
}

//현재 라벨들의 위치를 조정해야한다
//이전에 배열로 관리했을 때에는 그냥 다 배열에서 꺼내서 가져왔기 때문에 스타일을 적용하는게 수월했지만
//대신 코드가 너무 복잡해졌었다
//지금은 따로 만들어서 조금은 수월해졌지만
//저 라벨들을 어떻게 위치해야할지 고민에 빠졌다
//현재 form안에는 입력창, 버튼 2개의 덩어리가 있고
//더 세분화 해보면 textinput, textareainput ,buttons 이렇게 3개의 덩어리가 있고
//더 더 세분화 해보면 textinput2개 textareainput1개, buttons 이렇게가 있네
//그러면 textinput들을 하나의 덩어리라고 생각을 하고,,,
//아니 근데 생각을 해보니깐 이렇게 하면 나중에 더 큰 프로젝트를 했을 때 너무 비효율 적일거 같은데
//진짜 내 생각으로는 그냥 배열로 한번에 관리를 해서 꺼내오는게 더 효율적일거 같은데
//일단 그건 해봤으니깐 다른방법으로 해보자 모르겄다 아 아닌가?/ 결국 이 정보들은 고정된 값이니깐
//아 그래서 useRecoilvalue를 쓰는건가??? 아니었다 이건 읽기전용이잖아
//하지만 입력창은 값이 변하잖아 그래서 좀 다른 이건 우선 다음에 알아보자

const Row = styled.div`
  display: grid;
  width: 940px;
  row-gap: 40px;
  column-gap: 70px;

  grid-template-columns: repeat(2, minmax(0, 1fr));
`;

const FormWrapper = styled.form`
  display: flex;
  flex-direction: column;
  min-height: 100vh; // 화면 전체 높이
  gap: 20px;
  max-width: 100%;
  margin: auto;
  align-items: center;
`;

const Label = styled.label`
  color: #bbc9cc;
  font-family: Manrope;
  font-size: 15px;
  font-style: normal;
`;

const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  grid-row: 1 / span 1;
  grid-column: 1 / span 1;
  justify-self: stretch;
`;

const InputGroup2 = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  align-self: stretch;
  gap: 12px;
`;

const ErrorMessage = styled.small`
  color: #2bb7f2;
  font-size: 15px;
`;
export default Form;

//이곳에는 사용자 입력창들과 버튼들이 있어야한다 그들의 부모컴포넌트이다
//먼저는 이곳에서 input들의 각각의 내용들을 pros로 넘겨줄 수 있도록 하자
//tyep, placholder, maxLaength, labael들을 넘겨줄 수 있도록 만들자
//이전에는 배열로 관리를 했으나 입력창의 내용들은 변하지 않는 데이터이기 때문에
//그냥 각각 정해서 나눠주면 될 듯

// const [value, setValue] = useState("");

// const handleInput = (e) => {
//   // 10자리로 제한
//   if (e.target.value.length <= 10) {
//     setValue(e.target.value);
//   }
// };

// <input
//   type="number"
//   value={value}
//   onChange={handleInput}
//   placeholder="최대 10자리"
// />

//input type nomer에는 maxLength가 안먹힌다
//그래서 이벤트를 달아서 if문 안에 넣어서 숫자를 제한해야한다
//음....코드가 길어질 거 같기보다은 굳이...필요할까 라는 생각이 들긴 하는데
//우선은 위에 양식이 있으니 나중에 써먹을 수 있다면 써먹자
