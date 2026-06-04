import React from 'react';
import { createRoot } from 'react-dom/client';

export const App = () => {
  return (
    <div>
      <h1>Hello from My Google AI Studio App</h1>
    </div>
  );
};

const rootElement = document.getElementById('root');
if (rootElement) {
  const root = createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
