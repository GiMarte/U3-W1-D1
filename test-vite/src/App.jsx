import "./App.css";
import ButtonComponent from "./assets/ButtonComponent";
import ImageComponent from "./assets/ImageComponent";

function App() {
  return (
    <>
      <div className="d-flex flex-column align-items-center">
        <ImageComponent src="https://placebear.com/199/199" alt="orso" />
        <ButtonComponent name="Btn 1" className="fs-1 text-success mt-5" />
      </div>
      <div className="d-flex flex-column align-items-center">
        <ImageComponent
          src="https://placebear.com/199/200"
          alt="orso piu grande"
        />
        <ButtonComponent name="Btn 2" className="fs-1 text-success mt-5" />
      </div>
    </>
  );
}

export default App;
