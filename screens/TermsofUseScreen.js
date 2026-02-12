import { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { redirectProfile } from '../config/utilities';

const TermsofUseScreenScreen = ({ navigation }) => {
  useEffect(() => {
    redirectProfile({navigation})
  }, [])
  return (
    <View style={styles.container}>
      <ScrollView>
        <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 8 }} >I) ÇEREZ (COOKIE)</Text>
        <Text style={{ marginBottom: 5 }}>
          Sitemizde (mobil uygulamaları dâhil tüm dijital platformlarında) muhtelif türde çerezler kullanılmaktadır. Bunlar oturum çerezleri, kalıcı çerezler, zorunlu çerezler, işlevsellik çerezleri, analiz çerezleri, ticari çerezler ve üçüncü parti çerezleri gibi tanımlama bilgileridir. Çerezler kullanıcının ziyaret ettiği internet sitesinin düzgün bir şekilde çalışmasını ve geliştirilmesini, kullanıcı deneyiminin kişiselleştirilmesini ve iyileştirilmesini, siteleri oturum açmadan ziyaret edebilmesini ve/veya tarafına (duruma göre internet tarayıcı ve/veya ilgili mobil uygulama kapalı olsa dahi görebileceği) ticari-sosyal amaçlı bildirimler yollanmasını ve genel olarak site kullanıcıları-ziyaretçilerine gerek ilgili sitede, gerek başkalarına ait sitelerde (sosyal medya-ağlar ve online reklam ağları dahil) genel ya da özelleştirilmiş bilgilendirmeler, reklam ve tanıtımlar sunulmasını-iletilmesini sağlamak amacıyla bilgisayarlara ve mobil cihazlara yerleştirilen küçük veri parçacıklarıdır. Çerezler bilgisayar-cihazlarda, varsa kanuni azami süre aşılmamak kaydıyla, amaca uygun bir süre ile tutulurlar.
        </Text>
        <Text style={{ marginBottom: 5 }}>
          Sitemizi (mobil versiyonları dahil) kullanan Ziyaretçiler (Üye-Müşterilerimiz dahil) yukarıda belirtilen uygulamayı, keza ilgili tanımlama bilgilerinin burada, kişisel veri mevzuatında ve bu bilgilendirme metninin diğer kısımlarında çeşitli bilgileriniz için öngörülen amaçlarla ve kapsamda-şartlarda işlenmesini (bu çerçevede üçüncü kişilere aktarım-paylaşımları ve kullanmaları dahil) kabul etmiş sayılırlar.
        </Text>
        <Text>
          Ziyaretçiler istedikleri her zaman cihazlarındaki program ve/veya işletim sistemi ve/veya internet tarayıcısının ayarlarından çerezleri düzenleyerek kaldırabilirler ve/veya anılan bildirimleri durdurabilirler (Bu takdirde Sitemizin/ilgili cihazın/programın arzu edildiği gibi çalışmayabileceği ve/veya bildirim içeriklerinden haberdar olunamayacağı bilinmelidir). Sitemizde çerez konumlandırmaktayız, kullanmaya devam ettiğinizde çerezler ile toplanan kişisel verileriniz Veri Politikamız-Bilgilendirmelerimizde belirtilen amaçlar ve yöntemlerle mevzuatına uygun olarak kullanılacaktır.
        </Text>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1, justifyContent: 'center', alignItems: 'center', padding:24
  },
});

export default TermsofUseScreenScreen;
