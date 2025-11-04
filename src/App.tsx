import React from 'react';
import './App.css'; // 你可能需要一些样式
import Live2dComponet from './Live2dComponent.tsx';
function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Welcome to My Live2D React App</h1>
        <p>Here is the Live2D Model:</p>
      </header>
      
      {/* 在这里使用 Live2D 组件 */}
      <Live2dComponet />

      {/* 你也可以在这里添加其他 React UI 元素 */}
    </div>
  );
}

export default App;