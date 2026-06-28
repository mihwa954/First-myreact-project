import styled from "styled-components";
import Gallery from "../Gallery";
import { ImgeList } from "../ImgeList";
import { useState } from "react";

//이곳은 App.js에 보낼 컴포넌트이다
//이곳에서는 사진들의 데이터가 보관되어있는 이미지 리스트의 데이터들을 props로 가져온다
//그 이미지들을 map을 돌려서 하나씩 꺼내온다 꺼내온 배열의 데이터들을 Gallery라는 자식 컴포넌트에게 넘겨주자
//그리고 이곳의 기능은 사용자들이 이미지를 하나씩 클릭을 할 때마다 사진의 상태가 변경된다
//어떤 id의 사진을 클릭할 때 그 id를 판단해서 기존에 없던 id값이면 상태가 변경되고 기존에 있던 id면 상태를 원상복구 시켜주는 로직이다
//음...결론적으로 사용자가 클릭을 할때마다 토굴함수가 발동이 되는데
//그 토굴함수에서는 사용자의 id를 받아와서 기존에 있던 id이면 필터로 걸러주고
//그게 아니라면 기존의 배열을 복사해서 새롭게 추가를 해준다는 의미이다

//즉 [1,2]이렇게 되어있다가 다시 클릭을 했는데 기존의 id가 있다면! [2]이런식으로 빼주는 것이다

function GalleryContaniner() {
  const [selectedIds, setSelectedIds] = useState([]);
  //useState는 함수안에서 선언해야한다
  //아까는 handleToggle 함수와 useState를 GalleryContaniner 함수 밖에서 실행해서 에러가 났었다
  console.log(selectedIds);

  function handleToggle(id) {
    const newSet = new Set(selectedIds);
    if (!newSet.delete(id)) {
      newSet.add(id);
    }
    setSelectedIds([...newSet]);
  }

  // Set는 순서가 없는 중복되지 않은 데이터의 집합입니다
  // 여기서 배열과 차이점을 이해하는 것이 무엇보다 중요한데요
  // 배열은 데이터를 순서있게 저장합니다
  // 그래서 인덱스를 통해서 특정 위치에 저장되어 있는 데이터에 접근이 가능합니다
  // 그리고 배열에는 동일한 값을 여러 번 저장할 수 있습니다.
  // 값이 동일하더라도 인덱스가 틀리기 때문에 데이터의 중복이 문제되지 않습니다.
  // 반면에 세트는 얼핏 보기에는 배열과 비슷해보일 수 있지만 사실 결이 아주 다른 자료구조입니다.
  // 세트는 배열처럼 인덱스를 통해서 접근할 수가 없으며 중복된 데이터를 허용하지 않습니다.
  // 따라서 기존에 세트에 저장되어 있는 값을 또 추가하면 아무 효력이 발생하지 않습니다

  // function handleToggle(id) {
  //   if (selectedIds.includes(id)) {
  //     const newSelectedIds = selectedIds.filter((itemId) => itemId !== id);
  //     setSelectedIds(newSelectedIds);
  //   } else {
  //     const newSelectedIds = [...selectedIds, id];
  //     setSelectedIds(newSelectedIds);
  //   }
  // }

  return (
    <ContaninerGrid>
      {ImgeList.IMGES.map((item) => (
        <Gallery
          key={item.id}
          Img={item.img}
          alt={item.alt}
          onClick={() => handleToggle(item.id)}
          //onClick는 id값을 가져오는 역할을 합니다 즉 클릭을 할때마다 발동이 되고
          //클릭을 할때마다 id값을 가져와서 배열에 넣었다가 뺐다가 하는 역할을 합니다
          //내가 구현하고 싶은 것은 클릭을 할 때 새로운 id이면 색상이 바뀌고 id가 빠지ㅁ면 원상복구니깐 배열에 id값을 넣어주는것도 필요하고 그 값이 새로운 값인지 아닌지를 판별하는 판독기가 필요한 거구나??
          isClicked={selectedIds.includes(item.id)}
        />
      ))}
    </ContaninerGrid>
  );
}

const ContaninerGrid = styled.div`
  display: inline-grid;
  row-gap: 17px;
  column-gap: 45px;
  grid-template-rows: repeat(2, fit-content(100%));
  grid-template-columns: repeat(5, fit-content(100%));
  padding: 32px 32px 0 32px;

  border-radius: 12px;
`;

export default GalleryContaniner;

//지금 내가 하고싶은것은 사용자가 클릭을 할 때 그 id값을 기억해서 그 id값에 위치한 데이터의 색상이 변경되도록 하고싶다
//리액트는 금붕어다 한번 렌더링이 되면 초기화가 되는것이다
//그러면 사용자가 클릭한 id값을 기억할 수 있는 기억 저장소를 만들어야한다
//기본값은 빈 배열로 놓으면 좋겠다 그래야 사용자가 클릭을 하면 그 id값이 배열로 들어오기 때문이다
//그럼 useState를 사용해야한다
//클릭값이 들어오면 그 값이 배열로 나열이 된다
//그런데 사용자가 계속 클릭을 한다면 중복된 값도 배열에 들어오게 된다
//그러면 어떤 id값의 데이터의 색상을 변경해야하는지 리액트는 감을 잡지 못할 것이다
//그러면 기존에 있는 id값을 빼주고 새로운 배열로 나열해서 id값들을 재정리해준다
//아니 그러면 내가 이전에 만들었던 isBlack라는 것을 굳이 넣을 필요가 없었지 않았나???
//클릭만 하면 변하게 하면 되는거잖아
//음~~~~우선은 onClick에서 id값을 구분할 수 있는 토굴함수를 만들고
//자식 컴포넌트에서 onClick을 props로 넘겨주고 onClick에 $이렇게 스타일을 넘겨주는 걸로 해보자
