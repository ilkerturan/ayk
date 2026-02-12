import { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { redirectProfile } from '../config/utilities';

const PrivacyPolicyScreen = ({ navigation }) => {
  useEffect(() => {
    redirectProfile({navigation})
  }, [])
  return (
    <View style={styles.container}>
      <ScrollView>
        <Text style={{ marginBottom: 5 }}>
          Sade Araştırma Danışmanlık Eğit. Bil. Hiz. Tic. Ltd. Şti. (“Şirket”) tarafından işletilen “www.anketyapkazan.com” adresindeki internet sitesi (“İnternet Sitesi”) ziyaret eden ve/veya herhangi bir şekilde kullanan kişiler (“Kullanıcı”) tarafından, işbu Gizlilik Politikasının İnternet Sitesi ve Mobil Uygulama kullanılmadan önce okunması gereklidir.
        </Text>
        <Text style={{ marginBottom: 5 }}>
          İnternet Sitesi ve Mobil Uygulama’da, Kullanıcılar’a daha iyi hizmet verebilmek amacıyla bazı kişisel bilgiler (isim, yaş, e-posta adresi, vb.) talep edilmektedir. İnternet Sitesi ve Mobil Uygulama ile toplanan bu veriler; kampanya çalışmaları veya Kullanıcı’nın hesabına yönelik özel iletişim ve promosyon faaliyetlerinin yapılabilmesi için İnternet Sitesi ve Mobil Uygulama bünyesinde kullanılmaktadır. Kişisel bilgiler haricinde; İnternet Sitesi veya Mobil Uygulama üzerinden yapılan işlemlere ait istatistiksel veriler analiz edilmekte ve saklanmaktadır. Şirket, üyelik formları ile kendisine iletilen bilgileri, Kullanıcılar’ın haberi veya aksi bir talimatı olmaksızın, üçüncü şahıslarla kesinlikle paylaşmamakta, faaliyet dışı hiçbir nedenle ticari amaçla kullanmamakta ve satmamaktadır.
        </Text>
        <Text style={{ marginBottom: 5 }}>
          İnternet Sitesi içeriğinde Google Analytics’in Yeniden Pazarlama & Demografi ve İlgi Alanı Raporlaması özellikleri kullanılmaktadır. Reklam ayarları kullanılarak Görüntülü Reklamcılık için Google Analytics’in kapsamı dışında kalabilir ve Google Görüntülü Reklam Ağı reklamları özelleştirilebilir. Google Analytics ile sağlanan demografik bilgiler, İnternet Sitesi’ni ve varsa İnternet Sitesi üzerinden verilen reklamları, Kullanıcılar’ın ilgi alanlarına göre özelleştirmek için kullanılmaktadır. İşbu bilgiler, hedef kitle çalışmalarında kullanılırken diğer Kullanıcılar’a ait bilgilerle birlikte olmak üzere reklam yayıncıları ile paylaşılabilir. Bu bilgiler herhangi bir şekilde kişisel bilgi (isim, soyadı, T.C Kimlik No, cinsiyet, yaş vb.) içermeyip, grup olarak Kullanıcı eğilimleri ile ilgili çalışmalar yapmak ve hedef kitleyi derlemek etmek amacıyla kullanılmaktadır. İşbu Kullanım Sözleşmesi’ni kabul edilmesiyle, anonim bilgilerin reklam yayıncıları ile reklam ve tanıtım amacıyla paylaşılmasına onay verilmektedir.
        </Text>
        <Text style={{ marginBottom: 5 }}>
          Google dahil üçüncü taraf sağlayıcılar, İnternet Sitesi ve Mobil Uygulama reklamlarını internet üzerindeki yayıncı sitelerde yer verdikleri banner alanlarında gösterecektir. Ziyaretçilerin İnternet Sitesi’ne ve Mobil Uygulama’ya geçmişte yaptığı ziyaretleri temel alarak reklamlarla ilgili bilgi toplamak, reklamları optimize etmek ve yayınlamak üzere İnternet Sitesi tarafından ve Google dahil üçüncü taraf sağlayıcılarca birinci taraf çerezler ile üçüncü taraf çerezler birlikte kullanılmaktadır. Kişisel Kullanıcı bilgileri, ancak resmi makamlarca talep edilmesi halinde ve yürürlükteki emredici mevzuat hükümleri gereğince açıklama yapmak zorunda olunduğu durumlarda resmi makamlara açıklanacaktır.
        </Text>
        <Text style={{ marginBottom: 5 }}>
          Ödeme sayfasında talep edilen Kullanıcı kredi kartı bilgileri, İnternet Sitesi ve/veya Mobil Uygulama’dan işlem yapan Kullanıcılar’ın güvenliğini en üst seviyede tutmak amacıyla hiçbir şekilde İnternet Sitesi ve Mobil Uygulama veya hizmet veren üçüncü şirketlerin sunucularında tutulmamaktadır. Bu şekilde ödemeye yönelik tüm işlemlerin İnternet Sitesi ve Mobil Uygulama ara yüzü üzerinden ilgili banka ile Kullanıcı’nın kullanmakta olduğu cihaz arasında gerçekleşmesi sağlanmaktadır.
        </Text>
        <Text style={{ marginBottom: 5 }}>
          Kullanıcı, işbu Kullanım Sözleşmesi’ni onaylayarak, Şirket ile paylaşmış olduğu bilgilerin şahsına ait olduğunu ve bu bilgilerin, satış ve pazarlama faaliyetlerinin yürütülebilmesi amacıyla ve her türlü iletişim aracına uygun bildiriminin sağlanması için Şirket’in iştiraki olan diğer tüzel kişiler ile de paylaşılabileceğine onay vermektedir.
        </Text>
        <Text style={{ marginBottom: 5 }}>
          İnternet Sitesi üyeliği çerçevesinde gönderilen e-postaların alt kısmında bulunan “Kampanya duyurularından haberdar olmak istemiyorsanız lütfen tıklayınız.” linkine tıklayarak veya İnternet Sitesi üzerinde "Profil" bölümünde bulunan "Profilimi düzenle" alanında "Kampanyalardan ve fırsatlardan haberdar olmak istiyorum" seçeneğini boş bırakarak e-posta gönderim listesinden her zaman çıkış yapılabilmektedir. Üye, kişisel verilerinin işlenmesine ve üçüncü kişilere aktarılmasına Kişisel Verilerin Korunması Kanunu (“Kanun”) kapsamında açıkça rıza göstermektedir. Kişisel veriler üyelik sıfatı devam ettiği sürece işlenecektir.
        </Text>
        <Text style={{ marginBottom: 5 }}>
          Kanun kapsamında Veri Sorumlusu Sade Araştırma Danışmanlık Eğit. Bil. Hiz. Tic. Ltd. Şti. olup Kanun’daki tüm sorumluluk ve yükümlülüklerine uymayı kabul etmektedir. Üye’nin kişisel verileri daha iyi bir alışveriş deneyimi sağlamak, istatistikî bilgi toplamak ve derlemek, ticari faaliyetleri geliştirmek üyelik sözleşmesinin Şirket’e yüklediği sorumlulukları yerine getirmek ve buna benzer amaçlarla işlenmektedir.
        </Text>
        <Text style={{ marginBottom: 5 }}>
          Üye, kendisine ait kişisel verilerinin Şirket’in belirleyeceği yurtiçi veya yurtdışında bulunan 3. kişilere işbu verilerin saklanması, depolanması ve herhangi bir amaçla işlenmesi için aktarılmasına açıkça onay verdiğini kabul beyan ve taahhüt eder.
        </Text>
        <Text style={{ marginBottom: 5 }}>
          Üye’ye ait Kişisel Veriler işbu başvuru formu marifetiyle ya da gerekli görülmesi halinde elektronik ortamlarda toplanmaktadır.
        </Text>
        <Text style={{ marginBottom: 5 }}>
          Üye; dilediği zaman Kanun kapsamında Veri Sorumlusu Şirket’e başvurarak kendisine ait kişisel verilerin işlenip işlenmediğini öğrenme, işlenen kişisel verileri varsa bunlara ilişkin bilgi talep etme, kişisel verilerin işlenme amacını ve bu verilerin amaca uygun kullanılıp kullanılmadığını öğrenme, kişisel verilerinin aktarıldığı üçüncü kişileri bilme, kişisel verilerindeki hataların düzeltilmesini ve eğer aktarım yapılmışsa ilgili üçüncü kişiden bu düzeltmenin istenmesini talep etme, kişisel verilerin işlenmesini gerektiren sebeplerin ortadan kalkması halinde bu verilerin silinmesini, yok edilmesini ya da anonim hale getirilmesini isteme ve eğer aktarım yapılmışsa bu talebin aktarılan üçüncü kişiye iletilmesini isteme, İşlenen verilerin neticesinde kişi ile ilintili olumsuz bir sonuç çıkmasına itiraz etme, Kanun’a aykırı veri işleme nedeniyle zararının ortaya çıkması halinde zararını yasalar çerçevesinde talep etme hakkına sahiptir.
        </Text>
        <Text style={{ marginBottom: 5 }}>
          Hizmetlerimizi kullanırken, yalnızca ticari olmayan kişisel kullanımınız için içeriğe erişmeyi, görüntülemeyi ve kullanmayı kabul edersiniz. İçeriğin hiç bir kısmı, sahibinin önceden yazılı izni olmadan indirilemez, kopyalanamaz, çoğaltılamaz, yeniden yayınlanamaz (başka web sitelerine veya mobil uygulamalara yeniden gönderilmek suretiyle de dahil), iletilemez, saklanamaz, satılamaz veya dağıtılamaz veya başka bir şekilde izin verilemez . Bu yasağa uymayanlar hakkında 5846 sayılı Fikir ve Sanat Eserleri Kanunu uyarınca yasal işlem yapılacaktır. ANKETYAPKAZAN.COM üzerinden yaptığınız kopyalama, çoğaltma, yayınlama gibi gizlilik ihlali durumunda oluşacak hukuki süreçlerde araştırmayı yapan firmalara iletişim/üyelik bilgilerinizin tarafımızca paylaşılmasına izin vermiş sayılırsınız.
        </Text>
        <Text style={{ marginBottom: 5 }}>
          ANKETYAPKAZAN.COM tescilli bir markadır. Marka tasarımı, logo, tişört tasarımları, web sitesi tasarımı, görseller, videolar ve metinler ANKETYAPKAZAN.COM markasına aittir ve izinsiz kullanılamaz. İzinsiz herhangi bir kullanım halinde ANKETYAPKAZAN.COM yasal haklarını kullanacaktır. Şirketimiz gizlilik, kişisel veri saklama-kullanım ve imha politikası ve Site kullanım şartları gibi konularda, keza müşteri-üyelerine sunacağı ürün, hizmet ve fırsatlarda, kampanya vb.lerinde gerekli görebileceği her türlü değişikliği yapma hakkını saklı tutar; bu değişiklikler Şirketimizce Siteden veya diğer uygun yöntemler ile duyurulduğu andan itibaren geçerli olur.
        </Text>
        <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 8 }}>
          İ) BİZE NASIL ULAŞABİLİRSİN?
        </Text>
        <Text style={{ marginBottom: 5 }}>
          Ziyaretçiler/Müşterilerimiz/Üyelerimiz tüm bu konularda ek bilgi istemlerini, her türlü talep ve şikâyetlerini aşağıdaki iletişim kanallarından ulaşarak Gizlilik politikalarımız ile ilgili herhangi bir soru, şikâyet veya önerin olduğunda info@anketyapkazan.com adresi üzerinden bizimle paylaşabilirsin.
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

export default PrivacyPolicyScreen;
