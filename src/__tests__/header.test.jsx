import { render, screen } from "@testing-library/react";
import Header from "../pages/detail/header";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import configureStore from "redux-mock-store";
import { thunk } from "redux-thunk";
import { mockCountryData } from "../utils/constants";

const createMockStore = configureStore([thunk]);

it("store yüklenme durumundayken ekrana loader gelir", () => {
  //Bu teste özel loading durumunda sahte bir store oluştur.
  const mockStore = createMockStore({ isLoading: true, data: null });

  //Component içerisinde react-router-dom ve react-redux özellikleri kullanıldığı için componentı renderlarken sağlayıcılar ile sarmaladık

  render(
    <Provider store={mockStore}>
      <BrowserRouter>
        <Header />
      </BrowserRouter>
    </Provider>
  );

  //Ekrana loader geliyor mu
  screen.getByTestId("loader");
});

it("store'a veri geldiğinde ekrana ülke ismi ve bayrağı gelir", () => {
  //Bu teste özel detay verilerine sahip sahte store oluştur.
  const mockStore = createMockStore({
    isLoading: false,
    data: mockCountryData,
  });

  render(
    <Provider store={mockStore}>
      <BrowserRouter>
        <Header />
      </BrowserRouter>
    </Provider>
  );

  //Loaderın ekranda olmadığından emin ol
  const loader = screen.queryByTestId("loader");
  expect(loader).toBeNull();

  //Ülke ismi ekranda mı vers1
  // const title = screen.getByRole("heading");
  //expect(title).toHaveTextContent("Türkiye");

  //Ülke ismi ekranda mı vers2
  screen.getByRole("heading", { name: "Türkiye" });

  //Ülke bayrağı ekranda mı?
  const img = screen.getByAltText(mockCountryData.flag.alt);

  //Ülke bayrağının kaynağı(src) doğru mu?
  expect(img).toHaveAttribute("src", mockCountryData.flag.png);
});
