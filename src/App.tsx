import { useState } from "preact/hooks";
import "./App.css";
import { IntroductionScreen } from "./components/screens/introduction-screen";
import { WindowControls } from "./components/molecules/window-controls";
import { ChatsScreen } from "./components/screens/chats-screen";
import { getConfig } from "./lib/config-mgr";

const isInitialized = () => {
  const config = getConfig();
  return config && config.initialized;
};

function App() {
  const [initialized, setInitialized] = useState(isInitialized());
  const [controls, setControls] = useState([]);

  return (
    <div class="flex flex-col w-full h-full">
      <WindowControls alignment="right" children={controls} />
      <main class="w-full h-full overflow-auto">
        {initialized ? (
          <ChatsScreen setControls={setControls} />
        ) : (
          <IntroductionScreen onFinish={() => setInitialized(true)} />
        )}
      </main>
    </div>
  );
}

export default App;
