/*
 ! Mock
 Yazığımız testler kesinlikle api istekleri gibi dış etkenlerden tamamen bağımsız olmalı, yani api'dan gelicek olan cevap testin sonucunu etkilememeli.

  Yani api'dan yanıt geliyor mu testi değil, o yanıt gelince arayüz doğru şekilde güncelleniyor mu testleri yapıcaz

  API isteği atan fonksiyonu "mock'layıp" api'ın döndüreceği cevabı biz belirleyeceğiz. Bu sayede test ortamında gerçek api isteği atmandan sahte verilerle arayüz güncellemelerini test edebileceğiz.
*/

//mock'lamak istediğimiz değişkeni import ederiz
import { totalApi } from "../utils/api";
import { render, screen, waitFor } from "@testing-library/react";
import Statistics from "../pages/home/statistics";
import { mockStatisticsData } from "../utils/constants";

//api isteğini atan get fonksiyonunun yerine sahte bir fonksiyon koy (mock)

jest.mock("../utils/api", () => ({
  totalApi: { get: jest.fn() },
}));

test("bileşen render olduğunda ekrana loader gelir", () => {
  //Sahte fonksiyon çağırılınca promise (yükleniyor) döndürmesini istedik
  totalApi.get.mockReturnValue(new Promise(() => {}));

  //Bileşeni renderla
  render(<Statistics />);

  //Ekranda loader component'ı var mı?
  screen.getByTestId("loader");
});

test("api'dan hata gelirse ekrana hata mesajı gelir", async () => {
  //Mock fonksiyonu çağırıldığı zaman hata döndürsün
  totalApi.get.mockRejectedValue(new Error("Bağlantı zaman aşımına uğradı"));

  render(<Statistics />);

  //Belirli bir sürenin ardından ekrana hata mesajı geliyor mu kontrol et
  //waitFor: Fonksiyonda verilen olay gerçekleşene kadar bir süre bekler
  await waitFor(() => screen.getByText("Üzgünüz bir hata oluştu"));
});

test("api'dan veri gelirse ekrana istatistikler gelir", async () => {
  //Mock fonksiyonu çağırıldığında istatistik verisi döndürsün
  totalApi.get.mockResolvedValue({ data: mockStatisticsData });

  render(<Statistics />);
  //api isteğinin yanıtlanmasını bekle
  await waitFor(() => expect(totalApi.get).toHaveBeenCalled());

  //Ekrana veriler geldi mi?
  screen.getByText("Toplam Vaka");
  screen.getByText("Aktif Vaka");
  screen.getByText("Toplam Vefat");
});
