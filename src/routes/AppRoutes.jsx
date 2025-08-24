import { createBrowserRouter } from "react-router-dom";
import Soal3 from "../pages/SoalPage3";
import Soal4 from "../pages/SoalPage4";
import NotFoundPage from "../pages/404";
import SoalPage1 from "../pages/SoalPage1";
import SoalPage2 from "../pages/SoalPage2";

const router = createBrowserRouter([
  {
    path: "/",
    element: <SoalPage1 />,
    errorElement: <NotFoundPage />,
  },
  {
    path: "/soal1",
    element: <SoalPage1 />,
  },
  {
    path: "/soal2",
    element: <SoalPage2 />,
  },
  {
    path: "/soal3",
    element: <Soal3 />,
  },
  {
    path: "/soal4",
    element: <Soal4 />,
  },
]);

export default router;
