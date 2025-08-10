import "./App.css";
import Routes from "./routes";

import { Provider } from "react-redux";
import store from "./store/app/store";

function App() {
  return (
    <div className="app">
      <Provider store={store}>
        <Routes />
      </Provider>
    </div>
  );
}

export default App;
