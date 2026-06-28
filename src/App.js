import styled from "styled-components";
import "./App.css";
import GalleryContaniner from "./component/GalleryContaniner";
import Form from "./component/Body/Form";

function App() {
  return (
    <AppWrapper>
      <AppContaninerWrapper>
        <GalleryContaniner />
        <Form />
      </AppContaninerWrapper>
    </AppWrapper>
  );
}

const AppWrapper = styled.div`
  padding: 40px;
  background-color: #000000;
`;

const AppContaninerWrapper = styled.div`
  padding: 32px;
  border-radius: 12px;
  background: linear-gradient(180deg, rgba(53, 53, 53, 1) 0%, rgba(0, 0, 0, 0.00) 100%);
display: flex;


flex-direction: column;
align-items: center;
gap: 15px;
grid-row: 1 / span 1;
grid-column: 1 / span 1;

  );
`;

export default App;
