import React from "react";
import { RouterProvider } from "react-router-dom";
import PublicRoutes from "./routes/PublicRoutes";

const App = () => {
  return (
    <div>
      <RouterProvider router={PublicRoutes} />
    </div>
  );
};

export default App;
