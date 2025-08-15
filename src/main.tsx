import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { AuthorshipContext } from "./Authorship.ts";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AuthorshipContext.Provider
      value={{
        author: "Diego Iván Martínez Escobar",
        title: "Miembro del Programa de Honores",
        copyright: {
          startYear: 2025,
        },
        affiliation: "Universidad de las Américas Puebla",
        major: "Ingeniería en Sistemas Computacionales",
      }}
    >
      <App />
    </AuthorshipContext.Provider>
  </StrictMode>
);
