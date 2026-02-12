import { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { redirectProfile } from '../config/utilities';

const KVKKScreen = ({ navigation }) => {
  useEffect(() => {
    redirectProfile({navigation})
  }, [])
  return (
    <View style={styles.container}>
      <ScrollView>
        <Text style={{ marginBottom: 5 }}>
          Ticari Elektronik İletişimi İçin İzin ve Onay: İşbu metin ile, Elektronik Ticaretin Düzenlenmesi Hakkında Kanun kapsamında , cep/ev/iş telefonu, mail adresi gibi iletişim bilgilerimin, tarafıma iş burada yazılı amaçlar ile ticari elektronik ileti gönderilmesi için alındığı, iletişim tercihlerimi istediğim her zaman ve hiçbir gerekçe göstermeksizin değiştirebileceğim, göndereceğiniz elektronik iletilerde (ya da varsa yetkili mercilerce kurulan/kurdurulan sistemde) İnternet Sitesi üzerinde "Profil" bölümünde bulunan "Profilimi düzenle" alanında "Bildirim almak istiyorum" seçeneğini boş bırakarak ilgili ticari elektronik iletişimi durdurabileceğim, ancak yasal olarak zorunlu iletişimlerin her halükarda devam edeceği hususlarında bilgilendirildim. Bu çerçevede, her türlü ürün ve hizmetlere ilişkin çeşitli tanıtım, reklam, kampanya, indirim, promosyon, satış ve pazarlama amacıyla, üyelik bilgilendirme, işlem ve uygulamaları için Şirketiniz SADE ARAŞ.DAN.EĞT.VE BİLİŞİM HİZ.TİC.LTD.ŞTİ.’nin tarafıma SMS/kısa mesaj, anlık bildirim, otomatik arama, bilgisayar, telefon, faks, e-posta / mail ve diğer elektronik iletişim araçları ile her türlü bilgilendirmeden haberdar olmak amacıyla ticari elektronik ileti gönderilmesine izin ve onay veriyorum.
        </Text>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24
  },
});

export default KVKKScreen;
