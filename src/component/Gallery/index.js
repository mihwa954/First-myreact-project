import styled from "styled-components";

function Gallery({ Img, alt, onClick, isClicked }) {
  return <Imge src={Img} alt={alt} onClick={onClick} $isClicked={isClicked} />;
}

const Imge = styled.img`
  width: 150px;
  height: 150px;
  border-radius: 20px;
  filter: ${(colorChange) =>
    colorChange.$isClicked
      ? "sepia(0.5) hue-rotate(150deg) saturate(40) brightness(0.9)"
      : "none"};
  opacity: ${(colorChange) => (colorChange.$isClicked ? 0.5 : 1)};

  cursor: pointer;
`;

export default Gallery;

//이 갤러리 페이지에서는 GalleryContaniner에서 props로 받아서 이미지들을 배치해준다
//이미 배열로 관리되고있는 이미지들을 GalleryContaniner에서 map을 돌려서 꺼내왔다
//이제 이곳에서는 꺼내온 이미지들을 나열해주는 로직을 만들자
//그러면 배열에서 꺼내오는 값들을 함수에 인자로 넣어야한다
