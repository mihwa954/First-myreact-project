export const ImgeList = {
  IMGES: [
    {
      id: 1,
      img: "https://images.unsplash.com/reserve/LJIZlzHgQ7WPSh5KVTCB_Typewriter.jpg?q=80&w=696&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "사진1",
    },
    {
      id: 2,
      img: "https://images.unsplash.com/photo-1592833578500-1082e18665a3?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "사진2",
    },

    {
      id: 3,
      img: "https://images.unsplash.com/photo-1565230698474-2a8a500c35cb?q=80&w=787&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "사진3",
    },

    {
      id: 4,
      img: "https://images.unsplash.com/photo-1517544845501-bb7810f64d76?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "사진4",
    },

    {
      id: 5,
      img: "https://images.unsplash.com/photo-1518633315629-40ca6becc5e3?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "사진5",
    },

    {
      id: 6,
      img: "https://plus.unsplash.com/premium_photo-1673621329410-e4ef5df05b69?q=80&w=736&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "사진6",
    },

    {
      id: 7,
      img: "https://images.unsplash.com/photo-1731115984796-268c30420d7e?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "사진7",
    },

    {
      id: 8,
      img: "https://plus.unsplash.com/premium_photo-1667339610013-020844b87990?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "사진8",
    },

    {
      id: 9,
      img: "https://images.unsplash.com/photo-1627526661094-ca7bd408917b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTA2fHxhJTIwYmxhY2stYW5kLXdoaXRlJTIwcGhvdG9ncmFwaHxlbnwwfHwwfHx8MA%3D%3D",
      alt: "사진9",
    },

    {
      id: 10,
      img: "https://plus.unsplash.com/premium_photo-1709142526592-4d1a2f82bf1c?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "사진10",
    },
  ],
};

//이곳은 이미지들을 배열로 관리하는 곳이다
//데이터를 관리할 수 있도록 만드는 문법?은 저렇게 써야한다
//함수안에 넣는 것이 아니다
//함수안에 사용하는 것은 리액트의 재렌더링의 타겟이 되기 때문에
//데이터가 변경될 수 있다
//그러면 왜 재렌더링의 대상이 되기 때문에 함수안에 쓰면 안되는 것인가?
//한 번 정해지면 변하지 않는 데이터를 컴포넌트 외부나 별도 파일로 두는 이유는
//컴포넌트 함수 내부에 배열을 선언하면, 리액트가 재렌더링 될 때마다 그 배열을 메모리에 새로 할당을 한다
//즉 그러면 메모리가 딸리겠지?????
//그러니 외부에 둬서 처음 로드될 때 딱 한 번만 만들어지고 재사용이 가능하기 때문이다
//또한 내부에서 배열을 만들면 렌더링이 될 때마다 배열의 주소값이 바뀐다
//이건 나중에 useEffect같은 최적화 도구를 쓸 대 버그를 일을킬 수 있기 때문이다???
//이게 무슨말이냐면 리액트의 컴포넌트는 함수잖아?
//재렌더링이 된다는 것은 함수를 처음부터 다시 실행한다는 것이잖아?
//음~~ 배열을 재렌더링이 될 때 매번 다른 메모리에 저장이 된다
//계속 값이 들어올 때마다 재렌더리이 되니깐 계속 다른 메모리에 저장이 되고
//결국 가비지셀렉터가 쌓이게 되면서 메모리 쓰레기가 쌓인다
//그리고 이미지들은 데이터베이스에서 관리를 하게되니깐 배열로 관리하는게 맞다
