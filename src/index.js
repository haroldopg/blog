import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

const root = createRoot(document.getElementById("root")); //  seleciona um elemento do DOM.
root.render(<App />); //Transforma o componente App em HTML.
