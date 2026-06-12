import configureStore from "redux-mock-store";
import Content from "../pages/detail/content";
import { thunk } from "redux-thunk";
import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { mockCountryData } from "../utils/constants";
const createMockStore = configureStore([thunk]);

it("store yüklenme durumundayken ekrana loader gelir", () => {
  const mockStore = createMockStore({
    isLoading: true,
    error: null,
    data: null,
  });

  render(
    <Provider store={mockStore}>
      <Content />
    </Provider>
  );
  screen.getByTestId("loader");
});

it("store hata durumundayken ekrana hata mesajı gelir", () => {
  const mockStore = createMockStore({
    isLoading: false,
    error: "Ülke bulunamadı",
    data: null,
  });
  render(
    <Provider store={mockStore}>
      <Content />
    </Provider>
  );
  screen.getByText("Ülke bulunamadı");
});

it("store'a veri geldiğinde her bir değer ekrana basılır", () => {
  const mockStore = createMockStore({
    isLoading: false,
    error: false,
    data: mockCountryData,
  });
  render(
    <Provider store={mockStore}>
      <Content />
    </Provider>
  );
  //Data nesnesini diziye çevir
  const arr = Object.entries(mockCountryData).filter(([key]) => key !== "flag");

  //Dizideki her bir key ve value değeri ekrana basılıyor mu?
  arr.forEach((item) => {
    //Ekrana item'ın key değeri basılıyor mu?
    screen.getByText(item[0]);

    //Ekrana item'ın value değeri basılıyor mu
    screen.getByText(item[1]);
  });
});
