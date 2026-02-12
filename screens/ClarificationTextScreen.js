import { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { redirectProfile } from '../config/utilities';

const ClarificationTextScreen = ({ navigation }) => {
  useEffect(() => {
    redirectProfile({navigation})
  }, [])
  return (
    <View style={styles.container}>
      <ScrollView>
        <Text style={styles.heading}>KİŞİSEL VERİLERİN KORUNMASI VE İŞLENMESİ HAKKINDA AYDINLATMA METNİ</Text>
        <Text style={styles.paragraph}>
          Söz konusu bu metin, Sade Araştırma Danışmanlık Eğit. Bil. Hiz. Tic. Ltd. Şti.’ye (“ANKETYAPKAZAN.COM”) aktarılan kişisel verilerin korunması konusundaki temel bilgilere aşağıda yer verilmiştir. ANKETYAPKAZAN.COM, 6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) m. 10’dan ve ilgili sair mevzuat kapsamında, kişisel verilerin elde edilmesi sırasında gerçek kişinin bilgilendirilmesi, aydınlatılması ve kişisel verilerin işlenmesi konusunda muvafakat verilmesi amacıyla tanzim edilmiştir. ANKETYAPKAZAN.COM işbu Kişisel Verilerin Korunması Hakkında Açıklama metnini yürürlükteki mevzuatta yapılabilecek değişiklikler çerçevesinde her zaman güncelleme hakkını saklı tutar.
        </Text>
        <Text style={styles.paragraph}>
          <Text style={styles.listItem}>VERİ SORUMLUSUNUN KİMLİĞİ KVKK’nın uygulanması bakımından Sade Araştırma Danışmanlık Eğit. Bil. Hiz. Tic. Ltd. Şti. ‘veri sorumlusu’ olabilir. Bu çerçevede ‘veri sorumlusunun kimliği’, Türkiye Cumhuriyeti kanunlarına uygun şekilde anonim şirket olarak kurulmuş ve aralıksız bir şekilde varlığını sürdüren, İstanbul Ticaret Sicil Memurluğu nezdinde 705499 sicil numarası ile kayıtlı, 0396061740900016 Mersis Numaralı, şirket merkezi Kozyatağı /İstanbul Türkiye adresinde bulunan’ Sade Araştırma Danışmanlık Eğit. Bil. Hiz. Tic. Ltd. Şti.’dir.</Text>
        </Text>
        <Text style={styles.paragraph}>
          <Text style={styles.listItem}>KİŞİSEL VERİLERİN İŞLENME AMACI Kişisel verileriniz ticari faaliyetlerimizi yürütmek amacıyla Sade Araştırma Danışmanlık Eğit. Bil. Hiz. Tic. Ltd. Şti. tarafından farklı kanallarla ve hukuki sebeplere dayanarak toplanmaktadır. Kişisel Verileriniz KVKK’nın 5’inci maddesinde belirtilen kişisel veri işleme şartların dayanarak, KVKK’nın 4’üncü maddesindeki kişisel veri işleme ilkelerine uygun şekilde işlenmektedir. Sade Araştırma Danışmanlık Eğit. Bil. Hiz. Tic. Ltd. Şti.’nin yürütmüş olduğu tüm kişisel veri işleme faaliyetlerinde KVKK başta olmak üzere ilgili tüm mevzuatta aranan yükümlülüklere de uygun olarak hareket edilmektedir. Kişisel verilerinizin işlenme amaçları; KVKK’nın 5. ve 6. maddelerinde belirtilen kişisel veri işleme şartları ve amaçları dahilinde Şirketimiz tarafından sunulan ürün ve hizmetlerden sizleri faydalandırmak için gerekli çalışmaların iş birimlerimiz tarafından yapılması; sunulan ürün ve hizmetlerin müşterilerimizin beğeni, kullanım alışkanlıkları ve ihtiyaçlarına göre özelleştirilerek müşterilerimize önerilmesi için gerekli çalışmaların yapılması; Şirketimiz tarafından yürütülen birebir ve/veya entegre pazarlama faaliyetleri, satış ve satış sonrası operasyonlar, web sitesi/mobil uygulamalar üzerinden alışveriş yapanın/yaptıranın kimlik bilgilerini teyit etmek, iletişim için adres ve diğer gerekli bilgileri kaydetmektir. Kişisel veriler ilgili mevzuatlar kapsamında ANKETYAPKAZAN.COM’un, sözleşmeye dayansın dayanmasın her türlü faaliyeti kapsamında işlenecektir. Kişisel veriler, e-ticaret faaliyetlerinin yürütülmesi amacıyla gerçek ve tüzel kişilerle, hissedarlarımızla, doğrudan / dolaylı yurtiçi/yurtdışı iştiraklerimizle; aracılık / acentelik sıfatı ile faaliyetlerini yürüttüğü şirketlerle ve resmi/idari makamlar ile ANKETYAPKAZAN.COM’un hizmet aldığı ya da hizmet almayı planladığı kişilerle paylaşılabilecektir. Kişisel veriler, Kişisel Verilerin Korunması Kanunu ile iş bu bilgilendirme ve muvafakat formu ve kanuna ve/veya sözleşmeye istinaden işlenmektedir. Verisi işlenen kişi ANKETYAPKAZAN.COM’a başvurarak kendisiyle ilgili;</Text>
        </Text>
        <Text style={styles.paragraph}>
          <Text style={styles.listItem}>a) Kişisel veri işlenip işlenmediğini öğrenme,</Text>
        </Text>
        <Text style={styles.paragraph}>
          <Text style={styles.listItem}>b) Kişisel verileri işlenmişse buna ilişkin bilgi talep etme,</Text>
        </Text>
        <Text style={styles.paragraph}>
          <Text style={styles.listItem}>c) Kişisel verilerin işlenme amacını ve bunların amacına uygun kullanılıp kullanılmadığını öğrenme,</Text>
        </Text>
        <Text style={styles.paragraph}>
          <Text style={styles.listItem}>d) Yurt içinde veya yurt dışında kişisel verilerin aktarıldığı üçüncü kişileri bilme,</Text>
        </Text>
        <Text style={styles.paragraph}>
          <Text style={styles.listItem}>e) Kişisel verilerin eksik veya yanlış işlenmiş olması hâlinde bunların düzeltilmesini isteme,</Text>
        </Text>
        <Text style={styles.paragraph}>
          <Text style={styles.listItem}>f) 7.maddede öngörülen şartlar çerçevesinde kişisel verilerin silinmesini veya yok edilmesini isteme,</Text>
        </Text>
        <Text style={styles.paragraph}>
          <Text style={styles.listItem}>g) (d) ve (e) bentleri uyarınca yapılan işlemlerin, kişisel verilerin aktarıldığı üçüncü kişilere bildirilmesini isteme,</Text>
        </Text>
        <Text style={styles.paragraph}>
          <Text style={styles.listItem}>h) İşlenen verilerin münhasıran otomatik sistemler vasıtasıyla analiz edilmesi suretiyle kişinin kendisi aleyhine bir sonucun ortaya çıkmasına itiraz etme,</Text>
        </Text>
        <Text style={styles.paragraph}>
          <Text style={styles.listItem}>i) Kişisel verilerin kanuna aykırı olarak işlenmesi sebebiyle zarara uğraması hâlinde zararın giderilmesini talep etme, haklarına sahiptir.</Text>
        </Text>
        <Text style={styles.paragraph}>
          <Text style={styles.listItem}>GÜVENLİK Yukarıda listelediğimiz bilgilerin güvenliği için SSL kullanıyoruz.</Text>
        </Text>
        <Text style={styles.paragraph}>
          <Text style={styles.listItem}>GİZLİLİK POLİTİKASI DEĞİŞİKLİKLERİ Gizlilik politikalarımız ile ilgili değişiklik yapma kararı aldığımızda bunu öncelikle web sitemiz üzerinden duyurur, ardından ANKETYAPKAZAN.COM üyelerine mail yolu ile haber veririz. Bu politika en son Mart 2020 tarihinde güncellenmiştir.</Text>
        </Text>
        <Text style={styles.paragraph}>
          <Text style={styles.listItem}>ÜYELİKTEN ÇIKMA, BİLGİLERİN SİLİNMESİ VEYA DEĞİŞTİRİLMESİ Sitemizden üyeliğini iptal ettiğin takdirde bizimle paylaştığın tüm bilgiler silinmiş olur.</Text>
        </Text>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
  },
  heading: {
    fontWeight: 'bold',
    fontSize: 24,
    marginVertical: 10,
  },
  paragraph: {
    fontSize: 16,
    marginVertical: 5,
  },
  listItem: {

  },
});

export default ClarificationTextScreen;
