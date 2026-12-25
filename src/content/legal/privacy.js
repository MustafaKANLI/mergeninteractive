// Gizlilik Politikası (tüm uygulamalar + bu site). Uygulamalara özel ayrıntılar 6. bölümdeki eklerde.
// Bir uygulama yeni veri toplamaya başlarsa ilgili eki ve 8/10. bölümdeki tabloları güncelle.
import { COMPANY, KIDS_APP, LEGAL_UPDATED } from '../site';

const p = (text) => ({ type: 'p', text });
const ul = (items) => ({ type: 'ul', items });
const h3 = (text) => ({ type: 'h3', text });
const note = (text) => ({ type: 'note', text });
const table = (head, rows) => ({ type: 'table', head, rows });
const cap = (t) => t.charAt(0).toLocaleUpperCase('tr-TR') + t.slice(1);
const K = KIDS_APP;

const tr = {
	kicker: 'Mergen Interactive · Yasal',
	title: 'Gizlilik Politikası',
	description: `Mergen Interactive uygulamalarının (RecipeLink, FlickList, Mergen Studio, PomoTails, ${K.tr}) ve bu sitenin kişisel verileri nasıl işlediği.`,
	updated: LEGAL_UPDATED.tr,
	summary: {
		title: 'Kısaca',
		items: [
			'Verilerini **satmıyoruz** ve başka uygulama ve sitelerde seni izleyip reklam **göstermiyoruz**. RecipeLink Android\'de reklam kimliğini yalnızca kendi reklamlarımızı ölçmek için kullanıyoruz.',
			'Yalnızca uygulamanın çalışması, güvenliği ve geliştirilmesi için gereken veriyi işliyoruz.',
			'Hesabını ve verilerini uygulamanın içinden ya da [Hesap ve veri silme](/delete-account) sayfasından istediğin zaman sildirebilirsin.',
			'Sağlık, din, siyasi görüş gibi özel nitelikli kişisel veri, konum (GPS) ve rehber bilgisi **toplamıyoruz**.',
			'Yapay zekâ özelliklerine ne gönderildiği aşağıda açıkça yazılı; RecipeLink bunu ilk kullanımda ayrıca sorar.',
			`${cap(K.tr)} çocuklar için tasarlandı: velinin onayıyla açılır, çocuktan ad ya da iletişim bilgisi istemez; analitik yalnızca veli izin verirse çalışır. Android'de ücretsiz sürümde çocuklara uygun, kişiselleştirilmemiş reklam çıkabilir; iPhone ve iPad'de reklam yoktur ([ayrıntılar](#cocuklar)).`,
			`Her soru ve talep için: [${COMPANY.email}](mailto:${COMPANY.email})`,
		],
	},
	sections: [
		{
			id: 'kapsam',
			title: 'Kapsam ve veri sorumlusu',
			blocks: [
				p(`Bu politika; **${COMPANY.brand}** markasıyla sunulan mobil uygulamalar (**RecipeLink**, **FlickList**, geliştirme aşamasındaki **PomoTails** ve **${K.tr}**), web uygulaması **Mergen Studio** ve bu internet sitesi (birlikte "Hizmetler") için geçerlidir.`),
				p(`6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") ve uygulanabildiği ölçüde AB Genel Veri Koruma Tüzüğü ("GDPR") bakımından **veri sorumlusu**, ${COMPANY.brand} adıyla faaliyet gösteren **${COMPANY.controller}**'dır (${COMPANY.city.tr}). İletişim: [${COMPANY.email}](mailto:${COMPANY.email}).`),
				p('KVKK m.10 kapsamındaki aydınlatma bilgileri ayrıca [KVKK Aydınlatma Metni](/kvkk)\'nde, Hizmetleri kullanma kuralları [Kullanım Koşulları](/terms)\'nda yer alır. Bu metinler birbirini tamamlar.'),
				p('Mergen Studio\'da bir şirket ya da ajans adına içerik yüklüyorsan (ör. müşteri görselleri), o içerikteki kişisel verilerin veri sorumlusu sen ya da kuruluşundur; biz bu verileri senin talimatınla, hizmeti sunmak için işleriz (veri işleyen).'),
			],
		},
		{
			id: 'veriler',
			title: 'İşlediğimiz kişisel veriler',
			blocks: [
				p('Hangi verinin işlendiği, kullandığın uygulamaya ve özelliğe bağlıdır. Genel kategoriler şunlardır; uygulamaya özel ayrıntılar [6. bölümde](#uygulamalar).'),
				table(
					['Kategori', 'Örnekler', 'Nereden gelir'],
					[
						['Kimlik ve hesap', 'Ad, e-posta adresi, Apple/Google hesap kimliği, misafir kullanımda rastgele oluşturulan kullanıcı kimliği', 'Sen (kayıt/giriş) ve giriş sağlayıcın (Apple, Google)'],
						['Profil', 'Kullanıcı adı, profil fotoğrafı, ülke, dil, isteğe bağlı doğum yılı ve cinsiyet (FlickList)', 'Sen'],
						['Kullanıcı içeriği', 'Kaydettiğin tarifler ve notlar, listeler, yorumlar, yüklediğin görseller, Mergen Studio briefleri ve tasarımları', 'Sen'],
						['Uygulama içi işlem ve kullanım', 'Hangi ekranı açtığın, hangi özelliği kullandığın, seri/seviye gibi oyun verileri, izleme geçmişi', 'Hizmetleri kullanman (otomatik)'],
						['Cihaz ve teknik', 'IP adresi, işletim sistemi, uygulama sürümü, dil, bildirim (push) anahtarı, hata kayıtları, IP\'den tahmin edilen ülke/şehir', 'Cihazın ve sunucularımız (otomatik)'],
						['Reklam kimliği', 'Android reklam kimliği (AAID; yalnızca RecipeLink Android uygulaması, reklam ölçümü için)', 'Cihazın (otomatik)'],
						[`Reklam gösterimi (yalnızca ${K.tr} Android)`, 'IP adresi ve ondan tahmin edilen yaklaşık konum, cihaz bilgisi, uygulama kümesi kimliği (app set ID), reklamın gösterilmesi ve reklama dokunma, hata ve performans kayıtları', 'Cihazın (otomatik; Google AdMob toplar)'],
						[`Abonelik ve kupon (yalnızca ${K.tr})`, 'Hangi mağazadan hangi paketin alındığı, mağazanın verdiği satın alma anahtarı ya da işlem numarası, başlangıç ve bitiş tarihi, yenileme ve deneme süresi durumu; girilen kupon, giriş ve kullanım tarihi, hatalı kod denemelerinin zamanı', 'Satın alan ya da kuponu giren yetişkin; App Store ve Google Play'],
						['İletişim', 'Bize yazdığın e-postalar, şikâyet ve destek talepleri', 'Sen'],
					],
				),
				h3('İşlemediklerimiz'),
				ul([
					'KVKK m.6 kapsamındaki **özel nitelikli kişisel veriler** (sağlık, din, ırk, siyasi düşünce, biyometrik veri vb.). Notlarına ya da yorumlarına bu tür bilgiler yazmamanı öneririz.',
					'Hassas konum (GPS), rehber, mikrofon kaydı, SMS ve arama kayıtları.',
					'iOS reklam kimliği (IDFA) ve uygulamalar arası takip. Android reklam kimliği yalnızca [6. bölümde](#uygulamalar) yazılan reklam ölçümü için işlenir.',
					'Ödeme kartı bilgileri (ücretli bir özellik olursa ödeme App Store, Google Play ya da lisanslı ödeme kuruluşu tarafından işlenir; kart bilgisi bize ulaşmaz).',
				]),
			],
		},
		{
			id: 'yontem',
			title: 'Verileri nasıl topluyoruz',
			blocks: [
				ul([
					'**Senin verdiğin bilgiler:** kayıt ve giriş, profil düzenleme, kaydettiğin içerikler, yüklediğin görseller, bize yazdıkların.',
					'**Giriş sağlayıcıları:** Apple ya da Google ile girdiğinde sağlayıcının paylaştığı ad, e-posta ve hesap kimliği. Apple "E-postamı gizle" seçeneğinde bize yalnızca Apple\'ın yönlendirme adresi gelir.',
					`**Otomatik yollarla:** uygulama ve sunucularımızın işleyişi sırasında oluşan teknik kayıtlar, analitik olayları (yalnızca RecipeLink, PomoTails ve veli izin verirse ${K.tr}) ve bildirim anahtarları.`,
					'**Cihaz izinleri:** kamera ve fotoğraflar yalnızca sen bir görsel eklemek istediğinde, pano yalnızca "Yapıştır"a dokunduğunda, bildirimler yalnızca izin verirsen kullanılır.',
				]),
			],
		},
		{
			id: 'amaclar',
			title: 'Amaçlar ve hukuki sebepler',
			blocks: [
				p('Kişisel verileri yalnızca aşağıdaki amaçlarla ve karşılarındaki hukuki sebebe dayanarak işleriz (KVKK m.5; GDPR m.6).'),
				table(
					['Amaç', 'KVKK hukuki sebebi', 'GDPR karşılığı'],
					[
						['Hesabını oluşturmak, girişi sağlamak, verilerini cihazlar arasında saklamak ve uygulamanın özelliklerini sunmak', 'Sözleşmenin kurulması ve ifası (m.5/2-c)', 'Sözleşme (6/1-b)'],
						['Bildirim ve hatırlatmaları göndermek', 'Sözleşmenin ifası (m.5/2-c); cihaz bildirim izni', 'Sözleşme (6/1-b)'],
						[`${K.tr}: yenilik ve duyuru bildirimleri göndermek`, 'Velinin açık rızası (m.5/1): Hesap sayfasında başta kapalı gelen ayrı anahtar ve cihaz bildirim izni; istendiği zaman geri alınabilir', 'Rıza (6/1-a, m.8)'],
						[`${K.tr}: yenilik, kampanya ve indirimler hakkında e-posta göndermek`, 'Velinin açık rızası (m.5/1) ve 6563 sayılı Kanun kapsamında ticari elektronik ileti onayı: başta boş gelen ayrı kutu; uygulamadan ya da e-postadaki bağlantıdan geri alınabilir', 'Rıza (6/1-a)'],
						[`${K.tr}: uygulama içi duyuruları bir kez göstermek ve kaç kişinin gördüğünü saymak`, 'Meşru menfaat (m.5/2-f)', 'Meşru menfaat (6/1-f)'],
						[`${cap(K.tr)} aboneliğini mağazadan doğrulamak, Premium\'u açmak ve geri yüklemek, kuponları uygulamak`, 'Sözleşmenin kurulması ve ifası (m.5/2-c); kupon ve satın alma sahteciliğini önlemek için meşru menfaat (m.5/2-f)', 'Sözleşme (6/1-b) / Meşru menfaat (6/1-f)'],
						['Güvenlik, kötüye kullanımın ve sahteciliğin önlenmesi, hataların giderilmesi', 'Meşru menfaat (m.5/2-f)', 'Meşru menfaat (6/1-f)'],
						['Ürün analitiği: hangi özelliklerin işe yaradığını anlamak ve uygulamayı geliştirmek (takma adlı olay verileri)', 'Meşru menfaat (m.5/2-f) — itiraz hakkın saklıdır', 'Meşru menfaat (6/1-f)'],
						[`${cap(K.tr)} için ürün analitiği (rastgele cihaz kimliğiyle, hesaba bağlanmadan)`, 'Velinin açık rızası (m.5/1); Hesap sayfasından istediği zaman geri alınabilir', 'Rıza (6/1-a, m.8)'],
						['Reklam ölçümü: kendi reklamlarımızın (Google Ads) kaç kurulum ve kullanım getirdiğini ölçmek (RecipeLink Android, reklam kimliği)', 'Meşru menfaat (m.5/2-f) — itiraz hakkın saklıdır; reklam kimliğini cihaz ayarlarından silebilirsin', 'Meşru menfaat (6/1-f)'],
						[`${cap(K.tr)} Android uygulamasının ücretsiz sürümünde kişiselleştirilmemiş reklam göstermek, reklam sıklığını sınırlamak, reklam sahteciliğini önlemek (Google AdMob)`, 'Meşru menfaat (m.5/2-f): ücretsiz sürümün sürdürülebilmesi; profil çıkarılmaz, velinin itiraz hakkı saklıdır', 'Meşru menfaat (6/1-f)'],
						['Yapay zekâ özelliklerini sunmak (RecipeLink akıllı ekleme ve pişirme adımları, Mergen Studio üretimleri)', 'Sözleşmenin ifası (m.5/2-c); RecipeLink\'te ilk kullanımda ayrıca açık rıza (m.5/1)', 'Sözleşme (6/1-b) / Rıza (6/1-a)'],
						['Topluluk kurallarını uygulamak, şikâyetleri incelemek (FlickList)', 'Sözleşmenin ifası (m.5/2-c), meşru menfaat (m.5/2-f)', 'Sözleşme / Meşru menfaat'],
						['Destek taleplerini ve KVKK başvurularını yanıtlamak', 'Hukuki yükümlülük (m.5/2-ç), sözleşmenin ifası (m.5/2-c)', 'Yasal yükümlülük (6/1-c)'],
						['Yetkili kurum taleplerini karşılamak, mevzuattan doğan yükümlülükleri yerine getirmek', 'Kanunlarda açıkça öngörülmesi ve hukuki yükümlülük (m.5/2-a, ç)', 'Yasal yükümlülük (6/1-c)'],
						['Bir hakkın tesisi, kullanılması veya korunması (uyuşmazlıklar)', 'm.5/2-e', 'Meşru menfaat (6/1-f)'],
					],
				),
				p('Meşru menfaate dayandığımız işlemlerde, menfaatimizin temel hak ve özgürlüklerine baskın gelip gelmediğini değerlendiririz; analitik verileri takma adlıdır ve satılmaz; reklam kimliği yalnızca kendi reklamlarımızın ölçümü için kullanılır, sana kişiselleştirilmiş reklam göstermek için kullanılmaz. Açık rızaya dayanan işlemlerde rızanı istediğin zaman geri alabilirsin; geri alma, önceki işlemleri hukuka aykırı hâle getirmez.'),
			],
		},
		{
			id: 'yapay-zeka',
			title: 'Yapay zekâ özellikleri',
			blocks: [
				p('Bazı özellikler, metni ya da görseli işlemek için üçüncü taraf yapay zekâ modellerini **OpenRouter** aracılığıyla kullanır. OpenRouter isteği, seçilen modelin sağlayıcısına (ör. OpenAI, Google, Anthropic) iletir.'),
				ul([
					'**RecipeLink – akıllı ekleme:** seçtiğin tarifin adı, açıklaması ve notları ile alışveriş listen ve dolabındaki ürünler gönderilir. Adın, e-postan ve hesap bilgilerin gönderilmez.',
					'**RecipeLink – pişirme modu:** "Pişirmeye başla" dediğinde, adımları hazırlamak için tarifin açıklaması ve notların gönderilir. Hazırlanan adımlar tarif başına bir kez oluşturulur ve hesabında saklanır; açıklama ya da notların değişirse yeniden hazırlanır. Adın, e-postan ve hesap bilgilerin gönderilmez.',
					'RecipeLink bu iki özellik için ilk kullanımda ayrıca izin ister; izin vermezsen kullanılmaz. Verdiğin izni istediğin zaman **Ayarlar › Gizlilik › Yapay zekâ özellikleri**\'nden geri alabilirsin.',
					'**Mergen Studio:** yazdığın brief, marka bilgileri (ad, renkler, marka sesi), yüklediğin logo ve referans görseller ile düzenleme talimatların gönderilir. Kendi OpenRouter anahtarını girersen anahtar yalnızca tarayıcında saklanır ve istekler doğrudan tarayıcından OpenRouter\'a gider.',
				]),
				p('Bu verileri yapay zekâ modeli eğitmek için kullanmayız. OpenRouter ve model sağlayıcıları verileri kendi politikalarına göre işler. Yapay zekâ çıktıları hatalı olabilir; özellikle malzeme, miktar ve alerjen bilgilerini kendin kontrol et.'),
			],
		},
		{
			id: 'uygulamalar',
			title: 'Uygulamalara özel bilgiler',
			blocks: [
				h3('RecipeLink'),
				ul([
					'**Hesap:** İlk açılışta otomatik olarak misafir (anonim) hesap oluşturulur. Dilersen hesabını Apple ya da Google hesabına bağlarsın; bu durumda e-posta ve ad işlenir. 30 gün boyunca hiç içerik eklenmemiş misafir hesapları otomatik silinir.',
					'**Tarifler:** link, başlık, gönderinin açıklaması, notların, etiketler, favori ve pişirme durumu, yapay zekâyla hazırlanan pişirme adımları. Kapak görseli, kaydedilen gönderiden alınıp bizim depolama alanımıza kopyalanır; bu dosyalar tahmin edilemez adreslerde, herkese açık depolamada tutulur.',
					'**Diğer içerik:** yemek planı, dolap ve son kullanma tarihleri, alışveriş listesi ve geçmişi, pişirme süreleri, tabak fotoğrafları (gizli depolama), seri/seviye/rozet gibi oyun verileri. Tarif hatırlatıcıları yalnızca cihazında tutulur.',
					'**Link önizleme:** kaydettiğin link, başlık ve görseli almak için bizim önizleme sunucumuza gönderilir; sunucu herkese açık sayfayı okur.',
					'**Teknik:** dil, uygulama sürümü, son etkinlik zamanı, son IP adresi ve IP\'den tahmin edilen ülke (ülke tahmini için IP adresi ipwho.is servisine gönderilir); bildirim anahtarı ve cihaz platformu.',
					'**Analitik:** PostHog (AB sunucuları) ile hangi özelliklerin kullanıldığına dair olaylar. Hesabını bağladıysan olaylar kullanıcı kimliğinle ilişkilendirilir; e-posta adresin analitiğe gönderilmez. Bunu **Ayarlar › Gizlilik › Kullanım verileri**\'nden kapatabilirsin. Onboarding\'deki isteğe bağlı "Bizi nereden duydun?" sorusuna verdiğin cevap (ve yazarsan içerik üreticisinin kullanıcı adı) da bu olaylarla birlikte saklanır. Ayrıca Google Firebase Analytics, uygulama açılışı ve ekran görüntüleme gibi temel kullanım bilgilerini otomatik toplar; bu ayar onu kapsamaz.',
					'**Reklam ölçümü (yalnızca Android):** Firebase Analytics, Android reklam kimliğini (AAID) toplar ve Google Ads ile paylaşır; böylece reklamlarımızın kaç kurulum ve kullanım getirdiğini ölçeriz. Reklam kimliğini sana kişiselleştirilmiş reklam göstermek ya da başka uygulamalarda seni izlemek için kullanmayız. Telefonunun ayarlarından (ör. **Ayarlar › Google › Reklamlar**) reklam kimliğini sıfırlayabilir ya da silebilirsin; sildiğinde toplanmaz. iOS\'ta reklam kimliği (IDFA) toplanmaz ve uygulamalar arası takip yapılmaz.',
					'**Veri merkezi:** Supabase, Singapur (AWS ap-southeast-1).',
				]),
				h3('FlickList'),
				ul([
					'**Hesap:** Apple ya da Google ile giriş; e-posta, ad ve hesap kimliği.',
					'**Profil:** kullanıcı adı, görünen ad, profil fotoğrafı, kapak görseli; isteğe bağlı doğum yılı, cinsiyet ve ülke. Profilini gizli yapabilirsin.',
					'**İzleme verileri:** takip ettiğin diziler ve filmler, izlediğin bölümler ve tarihleri, puanlar, tepkiler, listeler ve favoriler.',
					'**Topluluk:** yorumlar (görsel ve spoiler işaretiyle), beğeniler, takip ilişkileri, gruplar, etkinlik akışı ve bildirimler. **Gizli olmayan profillerde profil, yorumlar ve etkinlikler diğer kullanıcılara görünür.** Şikâyet ve engelleme kayıtları topluluk güvenliği için tutulur.',
					'**İçe aktarma:** TV Time\'dan dışa aktardığın dosya cihazında okunur; içindeki izleme geçmişi hesabına aktarılır.',
					'**Katalog:** dizi/film bilgileri ve görseller doğrudan TheTVDB\'den alınır; arama sorgun ve IP adresin TheTVDB\'ye iletilir.',
					'**Bildirimler:** yalnızca cihazında planlanan yerel bildirimler. FlickList\'te analitik aracı yoktur.',
					'**Veri merkezi:** Supabase, Almanya (AWS eu-central-1).',
				]),
				h3('Mergen Studio'),
				ul([
					'**Hesap:** e-posta, ad ve şifre (şifren yalnızca geri döndürülemez biçimde, özetlenmiş olarak saklanır).',
					'**Çalışma alanı:** organizasyonlar, projeler, ekip üyeleri ve roller, davet edilen e-posta adresleri.',
					'**İçerik:** briefler, marka kiti (logo, renkler, marka sesi), yüklenen referans görseller, üretilen metinler ve tasarımlar, sürümler. **Paylaşım linki oluşturursan linke sahip herkes ilgili tasarımı görebilir.**',
					'**Barındırma:** Vercel. **Veri merkezi:** Supabase, İrlanda (AWS eu-west-1).',
				]),
				h3('PomoTails (yayımlandığında)'),
				ul([
					'Yayımlandığı tarihten itibaren geçerlidir. Misafir olarak başlarsın; dilersen Apple ya da Google hesabını bağlarsın.',
					'Görevler ve kategorileri, odak oturumları (süre, başlangıç ve bitiş), gün notları, ayarlar, oyun durumu (kazanılan puanlar, eşyalar, oda düzeni) ve galeriden seçersen profil fotoğrafı.',
					'Hatırlatma ve evcil hayvan bildirimleri sunucudan push olarak gönderilir; bunun için bildirim anahtarı işlenir.',
					'**Analitik:** PostHog (AB sunucuları) ve Google Firebase Analytics.',
					'**Veri merkezi:** Supabase, İrlanda (AWS eu-west-1).',
				]),
				h3(`${cap(K.tr)} (2-8. sınıf; yayımlandığında)`),
				ul([
					'**Kimin için:** 2-8. sınıftaki çocuklar (yaklaşık 7-14 yaş). Uygulama ilk açılışta bir yetişkinin onayını ister; onay paneli çarpma işlemiyle açılan ebeveyn kapısının arkasındadır. Veli [Kullanım Koşulları](/terms)\'nı kabul eder, bu politikayı ve [KVKK Aydınlatma Metni](/kvkk)\'ni "okudum ve anladım" olarak onaylar. Onay verilmeden bulut yedeği, analitik ve reklam başlamaz; metinler değişirse onay yeniden istenir.',
					'**Hesap:** onaydan sonra misafir (anonim) hesap oluşturulur. Bir yetişkin dilerse Google ya da (iOS\'ta) Apple hesabını bağlar ya da kendi e-postası ve şifresiyle hesap açar; bu durumda e-posta ve hesap kimliği işlenir. Şifre yalnızca geri döndürülemeyen özeti hâlinde saklanır. E-postayı doğrulamak ya da şifreyi yenilemek için gönderilen kod Resend üzerinden iletilir; bu sağlayıcıya yalnızca e-posta adresi ve e-postanın metni gider. Kötüye kullanımı önlemek için kod isteklerinin zamanı, e-posta ve IP adresinin özetiyle birlikte yaklaşık bir gün tutulur. Hesap bağlama, ayarlar ve "Bize bildir" ebeveyn kapısının arkasındadır.',
					'**İşlenen veriler:** seçilen sınıf ve dünya, arkadaş karakterin görünümü ve çocuğun isteğe bağlı olarak verdiği adı, tamamlanan dersler ve yıldızlar, öğrenilen ve zorlanılan kelimeler, oyun puanları, günlük seri ve günlük çalışma özeti, sınav sonuçları (tür, temalar, puan, süre; sınavda yazılan cevaplar yalnızca cihazda kalır); onay kayıtları (metin sürümü ve tarih).',
					'**İstenmeyenler:** çocuğun adı, doğum tarihi, okulu, fotoğrafı, konumu ya da iletişim bilgisi istenmez. Reklam kimliği toplanmaz (Android\'de reklam kimliği izni engellenmiştir); başka kullanıcılarla mesajlaşma yoktur. Sesli okuma cihazın kendi ses motoruyla yapılır, mikrofon kullanılmaz.',
					'**Abonelik:** Premium, ebeveyn kapısının arkasında App Store ya da Google Play üzerinden satın alınır; ödemeyi mağaza alır, kart bilgisi ve mağaza hesabının adı ya da e-postası bize ulaşmaz. Satın almayı doğrulamak için mağazanın verdiği satın alma anahtarını Apple\'a ya da Google\'a sorarız ve hesapla birlikte şunları saklarız: mağaza, paket, bu anahtar ya da işlem numarası, başlangıç ve bitiş tarihi, yenilenip yenilenmeyeceği, deneme süresi ve kullanılan indirim teklifi, son kontrol tarihi. Aboneliğin sürüp sürmediğini görmek için mağazaya belirli aralıklarla yeniden sorarız. Bizim hediye ettiğimiz Premium için başlangıç ve bitiş tarihiyle kısa bir not tutulur.',
					'**Kuponlar:** Hesap sayfasında bir kupon girilirse hangi kuponun, ne zaman girildiği ve ne zaman kullanıldığı hesapla birlikte saklanır; böylece indirim ya da Premium süresi doğru hesaba uygulanır ve kupon sınırından fazla kullanılmaz. Kod tahminini önlemek için hatalı denemelerin zamanı da tutulur, yazılan hatalı kod saklanmaz. Bu kayıtlar reklam ya da profil çıkarma için kullanılmaz.',
					'**Reklam (yalnızca Android, ücretsiz sürüm):** biten bir oyunun, dersin ya da sınavın ardından Google AdMob üzerinden tam ekran reklam gösterilebilir. Çocuk isterse, bir dersi ya da ek bir sınavı açmak veya oyunda canı bitince devam etmek için de kısa bir reklam izleyebilir; bu reklam yalnızca kendisi düğmeye basınca açılır. Ders ve sınav sırasında ve uygulama açılırken reklam çıkmaz; Premium\'da ve iPhone ile iPad\'de hiç reklam yoktur. Her reklam isteği "çocuk" olarak işaretlenir, yalnızca genel izleyiciye uygun (G) reklam istenir ve kişiselleştirme kapalıdır: çocuğun profili çıkarılmaz, ilgi alanına göre reklam gösterilmez. Reklama dokunulursa reklamverenin sayfası ya da mağaza sayfası uygulamanın dışında açılabilir.',
					'**Reklam için işlenen veriler:** Google AdMob; IP adresini (yaklaşık konum tahmini için de kullanılabilir), cihaz bilgisini, uygulama kümesi kimliğini (app set ID), reklamla etkileşimi ve hata ile performans kayıtlarını toplar. Bunları reklamı göstermek, sıklığını sınırlamak, toplu raporlama ve sahteciliği önlemek için kullanır. Biz AdMob\'a çocuğun ilerlemesini, arkadaş karakterine verdiği adı, hesap kimliğini ya da e-postayı göndermeyiz. Kaç reklam gösterildiği, sıklığı sınırlamak için cihazda tutulur. Uygunsuz bir reklam görürsen Hesap sayfasındaki "Bize bildir" ile iletebilirsin.',
					'**Analitik:** yalnızca veli onay ekranında ayrıca izin verirse (kutusu boş gelir). PostHog (AB sunucuları) ile, rastgele bir cihaz kimliğiyle gönderilir; hesaba ya da e-postaya bağlanmaz, IP adresi saklanmaz ve konum tahmini yapılmaz. Gönderilenler: açılan ekranlar, ders, oyun ve sınav sonuçları, abonelik adımları (abonelik ekranının açılması, seçilen paket, kupon kullanıldığı bilgisi; kuponun kodu gönderilmez), reklam gösterildiği bilgisi, bildirim ayarları (açık ya da kapalı, hatırlatma saati), duyurunun görüldüğü, bildirime ya da duyuruya dokunulduğu ve değerlendirme penceresinin istendiği bilgisi, seçilen sınıf ve dünya, uygulama sürümü, cihaz türü (iOS/Android). İzin **Profil › Hesap** sayfasından geri alınabilir.',
					'**Bize bildir:** velinin yazdığı mesaj, isteğe bağlı bıraktığı e-posta ve mesajla birlikte sınıf, dünya, tamamlanan ders sayısı, uygulama sürümü ve cihaz türü. Hesap silinince mesaj kişiyle bağı koparılarak saklanabilir.',
					'**Günlük hatırlatma:** veli açarsa seçilen saatte telefonun kendisi haber verir. Hatırlatma cihazda planlanır, sunucumuza kaydedilmez; saat ayarı yalnızca analitik izni verildiyse analitiğe gider.',
					'**Yenilik ve duyuru bildirimleri:** başta kapalıdır, yalnızca bir yetişkin ebeveyn kapısının arkasından açabilir. Açılınca telefonun bildirim adresi (push anahtarı) alınır ve hesapla birlikte saklanır; yanında cihaz türü (iOS/Android), uygulama sürümü ve son güncelleme tarihi tutulur. Bildirimin kime gideceği sınıfa, hesabın ücretsiz ya da Premium olmasına, uygulamanın en son ne zaman açıldığına ve sürüme göre seçilebilir. Bildirim Expo üzerinden, Android\'de Google\'ın, iPhone ve iPad\'de Apple\'ın bildirim hizmetiyle iletilir; bu sağlayıcılara bildirim adresi, uygulamanın bu cihazdaki rastgele kurulum kimliği ve bildirimin metni gider, çocuğun ilerlemesi, arkadaş karakterine verdiği ad ya da e-posta gitmez. **Profil › Hesap › Bildirimler**\'den kapatılınca adres sunucumuzdan silinir (internet yoksa uygulamanın bağlandığı ilk açılışta).',
					'**Hesap güvenliği e-postaları:** şifre, e-posta adresi ya da giriş yöntemi değişince hesabın e-posta adresine haber gider. Bu e-postalar hesabı korumak içindir, reklam içermez. Göndermek için olayın türü, zamanı ve alıcı adresi kaydedilir; adres gönderimden sonra kayıttan silinir.',
					'**Kampanya e-postaları:** yalnızca bir yetişkin, onay ekranında ya da **Profil › Hesap** sayfasında başta boş gelen ayrı kutuyu işaretlerse, hesaba bağlı e-posta adresine yenilik, kampanya ve indirimler hakkında ileti gönderilebilir. Onay vermemek uygulamanın kullanımını etkilemez. Onayın ve reddin zamanı ile metnin sürümü saklanır. Onay aynı sayfadan ya da her iletideki "Abonelikten çık" bağlantısından geri alınır; bağlantı uygulama silinmiş olsa da çalışır.',
					'**Uygulama içi duyurular:** hangi duyurunun ne zaman görüldüğü ve düğmesine basılıp basılmadığı hesapla birlikte saklanır; böylece aynı duyuru yeniden çıkmaz ve kaç kişinin gördüğünü bilebiliriz.',
					'**Mağaza değerlendirmesi:** ebeveyn bölümünde Google Play\'in ya da App Store\'un kendi değerlendirme penceresi açılabilir. Verilen puan ve yorum mağazaya gider; uygulama puan verilip verilmediğini öğrenmez.',
					'**Silme:** **Profil › Hesap › Hesabı ve verileri sil** ile hesap, buluttaki tüm ilerleme, abonelik ve kupon kayıtları, kampanya e-postası onayı, bildirim adresi ve duyuru görülme kayıtları hemen silinir; misafir hesabın giriş kaydı da silinir. Bağlı hesabın giriş kaydı (e-posta ve şifre özeti dahil), aynı hesapla başka bir uygulamamız kullanılmıyorsa silinir. Bağlı Google ya da Apple hesabının kendisine dokunulmaz. Hesabı silmek mağazadaki aboneliği iptal etmez; aboneliği App Store ya da Google Play ayarlarından ayrıca iptal etmek gerekir.',
					'**Veri merkezi:** Supabase, İrlanda (AWS eu-west-1).',
				]),
				h3('Bu internet sitesi'),
				p('Site Vercel üzerinde barındırılır. Analitik ya da reklam çerezi kullanmaz ve üçüncü taraf kaynak (yazı tipi, görsel, betik) yüklemez; yalnızca dil tercihin tarayıcında saklanır. Barındırma sağlayıcısı güvenlik ve işletim amacıyla kısa süreli erişim kayıtları (IP adresi, tarih, istenen sayfa) tutar.'),
			],
		},
		{
			id: 'aktarim',
			title: 'Verileri kimlerle paylaşıyoruz',
			blocks: [
				p(`Verilerini satmayız. RecipeLink Android\'de reklam kimliği yalnızca reklam ölçümü için, ${K.tr} Android\'de [6. bölümde](#uygulamalar) yazılan veriler yalnızca kişiselleştirilmemiş reklam göstermek için Google ile paylaşılır; bunun dışında reklam ağlarıyla veri paylaşmayız. Hizmetleri sunabilmek için yalnızca aşağıdaki hizmet sağlayıcılarla, gereken ölçüde paylaşırız. Bu sağlayıcılar verileri bizim adımıza ve kendi güvenlik yükümlülükleri çerçevesinde işler; Google AdMob ise topladığı reklam verileri bakımından ayrı bir veri sorumlusudur ([Google\'ın verileri nasıl kullandığı](https://policies.google.com/technologies/partner-sites?hl=tr)).`),
				table(
					['Sağlayıcı', 'Ne için', 'Hangi hizmette', 'Konum'],
					[
						['Supabase Inc. (AWS altyapısı)', 'Hesap ve giriş, veritabanı, dosya depolama, sunucu fonksiyonları', 'Tümü', 'Singapur, Almanya, İrlanda (yukarıda uygulama bazında)'],
						['PostHog Inc.', 'Ürün analitiği', `RecipeLink, PomoTails, ${K.tr} (veli izniyle)`, 'AB (Almanya)'],
						['Google LLC – Firebase, Google Ads', `Analitik (${K.tr} hariç), reklam ölçümü (yalnızca RecipeLink Android), Android bildirim iletimi`, `PomoTails, RecipeLink, ${K.tr} (yalnızca Android bildirim iletimi, veli açarsa)`, 'ABD ve diğer ülkeler'],
						['Google LLC – AdMob', 'Kişiselleştirilmemiş reklam gösterimi (yalnızca Android, ücretsiz sürüm)', K.tr, 'ABD ve diğer ülkeler'],
						['Apple Inc.', `Apple ile giriş, iOS bildirim iletimi, abonelik doğrulama (${K.tr})`, 'iOS uygulamaları', 'ABD'],
						['Google LLC', `Google ile giriş, abonelik doğrulama (${K.tr} Android)`, `RecipeLink, FlickList, PomoTails, ${K.tr}`, 'ABD'],
						['Resend (Plus Five Five, Inc.)', 'Doğrulama, şifre yenileme ve hesap güvenliği e-postaları; onay verilmişse kampanya e-postaları', K.tr, 'ABD'],
						['Expo (650 Industries Inc.)', 'Bildirim gönderim altyapısı', `RecipeLink, PomoTails, ${K.tr} (veli açarsa)`, 'ABD'],
						['OpenRouter Inc. ve model sağlayıcıları', 'Yapay zekâ işlemleri', 'RecipeLink, Mergen Studio', 'ABD ve sağlayıcının ülkesi'],
						['Vercel Inc.', 'Web barındırma (bu site ve Mergen Studio), link önizleme sunucusu', 'Site, Mergen Studio, RecipeLink', 'Küresel (ABD merkezli)'],
						['ipwho.is', 'IP adresinden ülke tahmini', 'RecipeLink', 'Yurt dışı'],
						['TheTVDB', 'Dizi ve film kataloğu', 'FlickList', 'ABD'],
					],
				),
				p('Bunların dışında; mahkeme, savcılık ya da yetkili kamu kurumlarının hukuka uygun talepleri üzerine ve kanunun zorunlu kıldığı ölçüde paylaşım yapabiliriz. Uygulamaları indirdiğin App Store ve Google Play, verileri kendi gizlilik politikalarına göre işler.'),
			],
		},
		{
			id: 'yurt-disi',
			title: 'Yurt dışına aktarım',
			blocks: [
				p('Hizmet sağlayıcılarımızın bir kısmı Türkiye dışındadır; bu nedenle kişisel verilerin yurt dışına aktarılır. Aktarımlar KVKK m.9 ve Kişisel Verilerin Yurt Dışına Aktarılmasına İlişkin Usul ve Esaslar Hakkında Yönetmelik çerçevesinde yapılır: Kişisel Verileri Koruma Kurulu\'nun yeterlilik kararı bulunmayan ülkelere aktarımda Kurul\'un ilan ettiği **standart sözleşmeler** gibi uygun güvenceler esas alınır; bunların sağlanamadığı hâllerde yalnızca Kanun\'da sayılan **arızi aktarım** şartları (ör. açık rızan ya da seninle yapılan sözleşmenin ifası için zorunlu olması) aranır.'),
				p('AB ve Avrupa Ekonomik Alanı\'ndaki kullanıcılar için Avrupa dışına aktarımlarda AB Komisyonu\'nun Standart Sözleşme Hükümleri ve/veya yeterlilik kararları (ör. AB–ABD Veri Gizliliği Çerçevesi) esas alınır.'),
			],
		},
		{
			id: 'saklama',
			title: 'Saklama süreleri',
			blocks: [
				table(
					['Veri', 'Süre'],
					[
						['Hesap, profil ve uygulama içeriği', 'Hesabın açık olduğu sürece. Hesabını sildiğinde aktif sistemlerden silinir; yedeklerden en geç 30 gün içinde döngüyle silinir.'],
						['RecipeLink boş misafir hesapları', '30 gün boyunca içerik eklenmezse otomatik silinir.'],
						['Analitik olayları', 'En fazla 24 ay; sonra silinir ya da anonim hâle getirilir.'],
						[`${cap(K.tr)}: analitik olayları`, 'En fazla 12 ay.'],
						[`${cap(K.tr)}: reklam verileri`, 'Sunucularımızda tutmayız; Google AdMob kendi politikasındaki sürelere göre saklar. Cihazdaki reklam sayacı, uygulama silinince silinir.'],
						[`${cap(K.tr)}: abonelik ve kupon kayıtları`, 'Hesabın açık olduğu sürece; hesap silinince silinir. Ödeme ve fatura kayıtlarını App Store ya da Google Play kendi politikasına göre saklar.'],
						[`${cap(K.tr)}: bildirim adresi`, 'Yenilik bildirimleri kapatılınca, hesap silinince ya da sağlayıcı adresin artık geçersiz olduğunu bildirince silinir; uygulama hiç açılmazsa en geç 270 gün sonra silinir.'],
						[`${cap(K.tr)}: duyuru görülme kayıtları`, 'Duyuru ya da hesap silinene kadar.'],
						[`${cap(K.tr)}: "Bize bildir" mesajları`, 'Mesaj sonuçlandıktan sonra en fazla 2 yıl; hesap silinince kişiyle bağı koparılır.'],
						['Sunucu ve erişim kayıtları', 'Altyapı sağlayıcısının kısa süreli kayıt döngüsü; bir güvenlik olayı varsa olay kapanana kadar; mevzuatın öngördüğü süreler saklıdır.'],
						['Şikâyet ve engelleme kayıtları (FlickList)', 'Hesap süresince; hesap kapatıldıktan sonra kötüye kullanımı önlemek için en fazla 1 yıl.'],
						['Destek yazışmaları ve KVKK başvuruları', 'Talebin sonuçlandırılmasından itibaren 2 yıl.'],
					],
				),
				p('Süresi dolan veriler, Kişisel Verilerin Silinmesi, Yok Edilmesi veya Anonim Hale Getirilmesi Hakkında Yönetmelik\'e uygun olarak silinir, yok edilir ya da anonim hâle getirilir.'),
			],
		},
		{
			id: 'guvenlik',
			title: 'Güvenlik ve veri ihlali',
			blocks: [
				ul([
					'Tüm bağlantılar TLS (HTTPS) ile şifrelenir.',
					'Veritabanında satır düzeyinde erişim kuralları (RLS) uygulanır: her kullanıcı yalnızca kendi verisine erişebilir; topluluk içerikleri yalnızca gösterilmesi amaçlanan ölçüde açıktır.',
					'Şifreler geri döndürülemez biçimde özetlenir; yapay zekâ ve yönetim anahtarları uygulama paketinde değil, sunucuda tutulur.',
					'Yönetim paneline erişim yetkili kişilerle sınırlıdır; gereğinden fazla veri toplamamaya (veri minimizasyonu) özen gösteririz.',
				]),
				p('Bir veri ihlali olursa KVKK m.12/5 uyarınca durumu en kısa sürede ve en geç 72 saat içinde Kişisel Verileri Koruma Kurulu\'na, makul süre içinde de etkilenen kişilere bildiririz. Hiçbir sistem tamamen risksiz değildir; şüpheli bir durum görürsen lütfen bize hemen yaz.'),
			],
		},
		{
			id: 'haklar',
			title: 'Hakların',
			blocks: [
				p('KVKK m.11 uyarınca; kişisel verilerinin işlenip işlenmediğini öğrenme, işlenmişse bilgi talep etme, işlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme, yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme, eksik veya yanlış işlenmişse düzeltilmesini ve şartları oluşmuşsa silinmesini isteme, bu işlemlerin aktarıldığı üçüncü kişilere bildirilmesini isteme, otomatik sistemlerle analiz sonucu aleyhine bir sonuç çıkmasına itiraz etme ve kanuna aykırı işleme nedeniyle zarara uğradıysan zararın giderilmesini talep etme haklarına sahipsin.'),
				p('AB/AEA\'da bulunuyorsan GDPR kapsamında ayrıca erişim, düzeltme, silme, işlemeyi kısıtlama, veri taşınabilirliği, itiraz ve rızanı geri alma hakların ile bulunduğun ülkedeki veri koruma otoritesine şikâyet hakkın vardır.'),
				p(`Taleplerini [${COMPANY.email}](mailto:${COMPANY.email}) adresine, mümkünse hesabında kayıtlı e-posta adresinden yazabilirsin. Kimliğini doğrulamak için ek bilgi isteyebiliriz. Başvurunu en geç 30 gün içinde ücretsiz sonuçlandırırız. Başvuru yolları ve Kurul\'a şikâyet hakkın [KVKK Aydınlatma Metni](/kvkk)\'nde ayrıntılı anlatılmıştır.`),
				p('Verilerinin bir kopyasını makinece okunabilir biçimde (JSON) istemek için de aynı adrese yazabilirsin.'),
			],
		},
		{
			id: 'silme',
			title: 'Hesap ve veri silme',
			blocks: [
				p('Hesabını uygulamanın ayarlarından silebilirsin; uygulamaya erişimin yoksa [Hesap ve veri silme](/delete-account) sayfasındaki yolla talep edebilirsin. Hesap silindiğinde profilin, içeriklerin, yüklediğin görseller ve analitik kimliğinle ilişkili kayıtlar silinir; yasal saklama yükümlülüğü olan kayıtlar yalnızca ilgili süre boyunca, erişimi kısıtlanarak tutulur.'),
			],
		},
		{
			id: 'cocuklar',
			title: 'Çocuklar',
			blocks: [
				p('RecipeLink, FlickList, PomoTails ve Mergen Studio 13 yaşından küçük çocuklara yönelik değildir ve bu hizmetlerde bilerek bu yaştaki çocuklardan kişisel veri toplamayız (AB ülkelerinde yerel mevzuattaki yaş sınırı uygulanır). Bir çocuğun bu hizmetlerde bize veri verdiğini düşünüyorsan bize yaz; ilgili hesabı ve verileri sileriz.'),
				p(`**${cap(K.tr)}** ise 2-8. sınıftaki çocuklar için tasarlanmıştır ve yalnızca velinin onayıyla kullanılır. Bu uygulamada çocuğa ait veriler en az düzeyde işlenir: öğrenme ilerlemesini saklamak, velinin satın aldığı aboneliği ya da girdiği kuponu hesaba uygulamak, veli izin verirse uygulamayı geliştirmek ve Android\'de ücretsiz sürümde kişiselleştirilmemiş reklam göstermek için. Ayrıntılar [6. bölümde](#uygulamalar).`),
				ul([
					'Uygulama açılırken velinin onayı alınır; onay paneli, hesap bağlama, ayarlar ve "Bize bildir" ebeveyn kapısının arkasındadır.',
					'iPhone ve iPad\'de reklam gösterilmez. Android\'de yalnızca ücretsiz sürümde, biten bir oyunun, dersin ya da sınavın ardından ya da çocuk bir dersi veya sınavı açmak, oyuna devam etmek için kendisi isteyince, çocuklara uygun ve kişiselleştirilmemiş reklam gösterilebilir; reklam kimliği toplanmaz ve çocuğun profili çıkarılmaz.',
					'Satın alma ve uygulamanın kendi dış bağlantıları yalnızca ebeveyn kapısının arkasındadır. Reklamlar bunun dışındadır: reklama dokunulursa uygulamanın dışında bir sayfa açılabilir.',
					'Analitik velinin ayrıca vereceği açık rızaya bağlıdır ve hesaba bağlanmayan rastgele bir kimlikle çalışır.',
					'Apple App Store\'un Çocuklar kategorisi ve Google Play\'in Aileler politikası kurallarına uyarız.',
					'Veli, çocuğunun verilerini uygulamanın içinden hemen silebilir ya da KVKK m.11 kapsamındaki haklarını kullanmak için bize yazabilir.',
				]),
			],
		},
		{
			id: 'cerezler',
			title: 'Çerezler ve cihaz depolaması',
			blocks: [
				p('**Bu site** yalnızca zorunlu teknik araçları kullanır: seçtiğin dil tarayıcının yerel depolamasında saklanır. Analitik, reklam ya da sosyal medya çerezi kullanılmaz. İleride bu tür bir araç eklenirse, önceden açık rızanı isteyen bir çerez tercih bandı gösterilir ve bu politika güncellenir.'),
				p('**Uygulamalar** oturumunu açık tutmak ve tercihlerini (tema, dil, bildirim ayarları gibi) hatırlamak için cihazının depolamasını kullanır. Bu veriler uygulamayı sildiğinde cihazından da silinir.'),
			],
		},
		{
			id: 'iletisim-izni',
			title: 'Bildirimler ve ticari ileti',
			blocks: [
				p('Uygulama bildirimleri (hatırlatmalar, seri uyarıları, topluluk bildirimleri gibi) hizmetin bir parçasıdır; cihaz ayarlarından ya da uygulama ayarlarından istediğin zaman kapatabilirsin. ' + `${cap(K.tr)} içinde bildirimleri yalnızca bir yetişkin açabilir; günlük hatırlatma ile yenilik bildirimleri ayrı ayrı açılıp kapatılır.` + ' 6563 sayılı Kanun kapsamında onayın olmadan e-posta ya da SMS ile ticari elektronik ileti göndermeyiz. Onay verdiysen her iletideki "Abonelikten çık" bağlantısıyla, neden belirtmeden ve ücretsiz olarak vazgeçebilirsin. Doğrulama kodu ve hesap güvenliği e-postaları ticari ileti değildir.'),
			],
		},
		{
			id: 'degisiklik',
			title: 'Değişiklikler',
			blocks: [
				p('Bu politikayı Hizmetlerdeki ya da mevzuattaki değişikliklere göre güncelleyebiliriz. Güncel sürüm her zaman bu sayfadadır ve üstteki "Son güncelleme" tarihi değişir. Önemli değişiklikleri uygulama içinden ya da e-postayla ayrıca duyururuz.'),
			],
		},
		{
			id: 'iletisim',
			title: 'İletişim',
			blocks: [
				p(`Veri sorumlusu: ${COMPANY.controller} (${COMPANY.brand}), ${COMPANY.city.tr}. E-posta: [${COMPANY.email}](mailto:${COMPANY.email}). Yazılı başvuru için posta adresi talep üzerine iletilir.`),
			],
		},
	],
};

const en = {
	kicker: 'Mergen Interactive · Legal',
	title: 'Privacy Policy',
	description: `How Mergen Interactive apps (RecipeLink, FlickList, Mergen Studio, PomoTails, ${K.en}) and this website process personal data.`,
	updated: LEGAL_UPDATED.en,
	translationNote: 'This English version is provided for convenience. Where Turkish law applies, the Turkish version prevails.',
	summary: {
		title: 'In short',
		items: [
			'We **do not sell** your data and we **do not follow** you across other apps or websites to show you ads. In RecipeLink for Android we use the advertising ID only to measure our own ads.',
			'We only process what is needed to run, secure and improve the apps.',
			'You can delete your account and data at any time in the app or via the [Account & data deletion](/delete-account) page.',
			'We **do not collect** special categories of data (health, religion, political opinions etc.), precise location (GPS) or contacts.',
			'What we send to AI features is listed below; RecipeLink asks for your permission before first use.',
			`${cap(K.en)} is designed for children: it opens with a parent\'s consent, asks the child for no name or contact details and uses analytics only if the parent allows it. On Android the free version may show child-appropriate, non-personalised ads; there are no ads on iPhone or iPad ([details](#cocuklar)).`,
			`For any question or request: [${COMPANY.email}](mailto:${COMPANY.email})`,
		],
	},
	sections: [
		{
			id: 'kapsam',
			title: 'Scope and data controller',
			blocks: [
				p(`This policy applies to the mobile apps offered under the **${COMPANY.brand}** brand (**RecipeLink**, **FlickList**, **PomoTails** and **${K.en}**, the last two still in development), the web app **Mergen Studio** and this website (together, the "Services").`),
				p(`Under Turkish Law No. 6698 on the Protection of Personal Data ("KVKK") and, where applicable, the EU General Data Protection Regulation ("GDPR"), the **data controller** is **${COMPANY.controller}**, trading as ${COMPANY.brand} (${COMPANY.city.en}). Contact: [${COMPANY.email}](mailto:${COMPANY.email}).`),
				p('The information notice required by Article 10 KVKK is in the [KVKK Information Notice](/kvkk), and the rules for using the Services are in the [Terms of Use](/terms). These documents complement each other.'),
				p('If you upload content on behalf of a company or agency in Mergen Studio (e.g. client images), you or your organisation are the controller of the personal data in that content; we process it on your instructions to provide the service (as a processor).'),
			],
		},
		{
			id: 'veriler',
			title: 'Personal data we process',
			blocks: [
				p('What we process depends on the app and features you use. The general categories are below; app-specific details are in [section 6](#uygulamalar).'),
				table(
					['Category', 'Examples', 'Source'],
					[
						['Identity and account', 'Name, email address, Apple/Google account ID, randomly generated user ID for guest use', 'You (sign-up/sign-in) and your sign-in provider (Apple, Google)'],
						['Profile', 'Username, profile photo, country, language, optional birth year and gender (FlickList)', 'You'],
						['User content', 'Recipes and notes you save, lists, comments, images you upload, Mergen Studio briefs and designs', 'You'],
						['In-app activity and usage', 'Screens you open, features you use, game data such as streaks and levels, watch history', 'Your use of the Services (automatic)'],
						['Device and technical', 'IP address, operating system, app version, language, push notification token, error logs, country/city estimated from IP', 'Your device and our servers (automatic)'],
						['Advertising ID', 'Android advertising ID (AAID; RecipeLink Android app only, for ad measurement)', 'Your device (automatic)'],
						[`Ad serving (${K.en} for Android only)`, 'IP address and the approximate location estimated from it, device information, app set ID, ads shown and tapped, error and performance logs', 'Your device (automatic; collected by Google AdMob)'],
						[`Subscription and coupons (${K.en} only)`, 'Which plan was bought in which store, the purchase token or transaction number issued by the store, start and end dates, renewal and free trial status; the coupon entered, when it was entered and used, the time of failed code attempts', 'The adult who makes the purchase or enters the coupon; App Store and Google Play'],
						['Communications', 'Emails you send us, reports and support requests', 'You'],
					],
				),
				h3('What we do not process'),
				ul([
					'**Special categories of personal data** under Article 6 KVKK / Article 9 GDPR (health, religion, ethnicity, political opinions, biometric data etc.). Please avoid writing such information in your notes or comments.',
					'Precise location (GPS), contacts, microphone recordings, SMS or call logs.',
					'The iOS advertising identifier (IDFA) or cross-app tracking. The Android advertising ID is processed only for the ad measurement described in [section 6](#uygulamalar).',
					'Payment card details (if a paid feature is offered, payment is handled by the App Store, Google Play or a licensed payment provider; card details never reach us).',
				]),
			],
		},
		{
			id: 'yontem',
			title: 'How we collect data',
			blocks: [
				ul([
					'**Information you give us:** sign-up and sign-in, profile edits, content you save, images you upload, messages you send.',
					'**Sign-in providers:** when you use Apple or Google, the name, email and account ID they share. With Apple\'s "Hide My Email" we only receive Apple\'s relay address.',
					`**Automatically:** technical logs created while the apps and our servers run, analytics events (only RecipeLink, PomoTails and, if a parent allows it, ${K.en}) and push tokens.`,
					'**Device permissions:** the camera and photos are used only when you choose to add an image, the clipboard only when you tap "Paste", notifications only if you allow them.',
				]),
			],
		},
		{
			id: 'amaclar',
			title: 'Purposes and legal bases',
			blocks: [
				p('We process personal data only for the purposes below, on the legal basis shown (Article 5 KVKK; Article 6 GDPR).'),
				table(
					['Purpose', 'KVKK legal basis', 'GDPR basis'],
					[
						['Creating your account, signing you in, storing your data across devices and providing app features', 'Performance of a contract (Art. 5/2-c)', 'Contract (6(1)(b))'],
						['Sending notifications and reminders', 'Performance of a contract (Art. 5/2-c); device notification permission', 'Contract (6(1)(b))'],
						[`${K.en}: sending news and announcement notifications`, 'Parent\'s explicit consent (Art. 5/1): a separate switch on the Account page, off by default, and the device notification permission; can be withdrawn at any time', 'Consent (6(1)(a), Art. 8)'],
						[`${K.en}: sending emails about news, campaigns and discounts`, 'Parent\'s explicit consent (Art. 5/1) and commercial message consent under Law No. 6563: a separate box that starts unticked; can be withdrawn in the app or through the link in the email', 'Consent (6(1)(a))'],
						[`${K.en}: showing in-app announcements once and counting how many people saw them`, 'Legitimate interest (Art. 5/2-f)', 'Legitimate interest (6(1)(f))'],
						[`Verifying a ${K.en} subscription with the store, unlocking and restoring Premium, applying coupons`, 'Performance of a contract (Art. 5/2-c); legitimate interest in preventing coupon and purchase fraud (Art. 5/2-f)', 'Contract (6(1)(b)) / Legitimate interest (6(1)(f))'],
						['Security, preventing abuse and fraud, fixing errors', 'Legitimate interest (Art. 5/2-f)', 'Legitimate interest (6(1)(f))'],
						['Product analytics: understanding which features work and improving the apps (pseudonymous event data)', 'Legitimate interest (Art. 5/2-f) — you may object', 'Legitimate interest (6(1)(f))'],
						[`Product analytics in ${K.en} (random device ID, not linked to an account)`, 'Parent\'s explicit consent (Art. 5/1); can be withdrawn at any time on the Account page', 'Consent (6(1)(a), Art. 8)'],
						['Ad measurement: measuring how many installs and how much use our own ads (Google Ads) bring (RecipeLink Android, advertising ID)', 'Legitimate interest (Art. 5/2-f) — you may object; you can delete the advertising ID in your device settings', 'Legitimate interest (6(1)(f))'],
						[`Showing non-personalised ads in the free version of ${K.en} for Android, limiting how often ads appear and preventing ad fraud (Google AdMob)`, 'Legitimate interest (Art. 5/2-f): keeping the free version available; no profiling, and the parent may object', 'Legitimate interest (6(1)(f))'],
						['Providing AI features (RecipeLink Smart Add and cooking steps, Mergen Studio generation)', 'Performance of a contract (Art. 5/2-c); plus explicit consent before first use in RecipeLink (Art. 5/1)', 'Contract (6(1)(b)) / Consent (6(1)(a))'],
						['Enforcing community rules and reviewing reports (FlickList)', 'Contract (Art. 5/2-c), legitimate interest (Art. 5/2-f)', 'Contract / Legitimate interest'],
						['Answering support requests and data protection requests', 'Legal obligation (Art. 5/2-ç), contract (Art. 5/2-c)', 'Legal obligation (6(1)(c))'],
						['Responding to lawful requests from authorities and meeting legal obligations', 'Expressly provided by law and legal obligation (Art. 5/2-a, ç)', 'Legal obligation (6(1)(c))'],
						['Establishing, exercising or defending legal claims', 'Art. 5/2-e', 'Legitimate interest (6(1)(f))'],
					],
				),
				p('Where we rely on legitimate interest, we assess that it does not override your fundamental rights and freedoms; analytics data is pseudonymous and never sold; the advertising ID is used only to measure our own ads, never to show you personalised ads. Where we rely on consent, you can withdraw it at any time; this does not affect processing carried out before.'),
			],
		},
		{
			id: 'yapay-zeka',
			title: 'AI features',
			blocks: [
				p('Some features use third-party AI models through **OpenRouter** to process text or images. OpenRouter forwards the request to the selected model provider (e.g. OpenAI, Google, Anthropic).'),
				ul([
					'**RecipeLink – Smart Add:** the title, description and notes of the recipe you pick, together with your shopping list and pantry items. Your name, email and account details are not sent.',
					'**RecipeLink – cooking mode:** when you tap "Start cooking", the recipe\'s description and your notes are sent to prepare the steps. The steps are created once per recipe and stored in your account; they are prepared again if the description or your notes change. Your name, email and account details are not sent.',
					'RecipeLink asks for your permission before these two features are first used and does not use them without it. You can withdraw your permission at any time in **Settings › Privacy › AI features**.',
					'**Mergen Studio:** your brief, brand information (name, colours, brand voice), the logo and reference images you upload and your editing instructions. If you enter your own OpenRouter key, it is stored only in your browser and requests go from your browser directly to OpenRouter.',
				]),
				p('We do not use this data to train AI models. OpenRouter and model providers process data under their own policies. AI output can be wrong; always double-check ingredients, quantities and allergens yourself.'),
			],
		},
		{
			id: 'uygulamalar',
			title: 'App-specific information',
			blocks: [
				h3('RecipeLink'),
				ul([
					'**Account:** a guest (anonymous) account is created automatically on first launch. You can link it to an Apple or Google account, in which case your email and name are processed. Guest accounts with no content for 30 days are deleted automatically.',
					'**Recipes:** link, title, the post\'s caption, your notes, tags, favourite and cooked status, AI-prepared cooking steps. The cover image is copied from the saved post into our storage; these files are kept in public storage at unguessable addresses.',
					'**Other content:** meal plan, pantry and expiry dates, shopping list and history, cooking times, plate photos (private storage), game data such as streaks, levels and badges. Recipe reminders are stored only on your device.',
					'**Link preview:** the link you save is sent to our preview server to fetch its title and image; the server reads the public page.',
					'**Technical:** language, app version, last activity time, last IP address and the country estimated from it (the IP address is sent to the ipwho.is service for this estimate); push token and device platform.',
					'**Analytics:** PostHog (EU servers) events about which features are used. If you linked your account, events are associated with your user ID; your email address is not sent to analytics. You can turn this off in **Settings › Privacy › Usage data**. Your answer to the optional "How did you hear about us?" question during onboarding (and a creator\'s username, if you type one) is stored with these events too. Google Firebase Analytics also automatically collects basic usage information such as app opens and screen views; that setting does not cover it.',
					'**Ad measurement (Android only):** Firebase Analytics collects the Android advertising ID (AAID) and shares it with Google Ads so we can measure how many installs and how much use our ads bring. We do not use the advertising ID to show you personalised ads or to follow you across other apps. You can reset or delete it in your phone\'s settings (e.g. **Settings › Google › Ads**); once deleted, it is not collected. On iOS the advertising ID (IDFA) is not collected and there is no cross-app tracking.',
					'**Data centre:** Supabase, Singapore (AWS ap-southeast-1).',
				]),
				h3('FlickList'),
				ul([
					'**Account:** sign in with Apple or Google; email, name and account ID.',
					'**Profile:** username, display name, profile photo, cover image; optional birth year, gender and country. You can make your profile private.',
					'**Watch data:** shows and movies you track, episodes you watched and when, ratings, reactions, lists and favourites.',
					'**Community:** comments (with images and spoiler flags), likes, follows, groups, activity feed and notifications. **If your profile is not private, your profile, comments and activity are visible to other users.** Report and block records are kept for community safety.',
					'**Import:** a file you exported from TV Time is read on your device and its watch history is imported into your account.',
					'**Catalogue:** show and movie data and images are fetched directly from TheTVDB; your search terms and IP address are sent to TheTVDB.',
					'**Notifications:** local notifications scheduled on your device only. FlickList has no analytics tool.',
					'**Data centre:** Supabase, Germany (AWS eu-central-1).',
				]),
				h3('Mergen Studio'),
				ul([
					'**Account:** email, name and password (stored only as an irreversible hash).',
					'**Workspace:** organisations, projects, team members and roles, invited email addresses.',
					'**Content:** briefs, brand kit (logo, colours, brand voice), uploaded reference images, generated copy and designs, versions. **If you create a share link, anyone with the link can view that design.**',
					'**Hosting:** Vercel. **Data centre:** Supabase, Ireland (AWS eu-west-1).',
				]),
				h3('PomoTails (once released)'),
				ul([
					'Applies from release. You start as a guest and can link an Apple or Google account.',
					'Tasks and categories, focus sessions (duration, start and end), daily notes, settings, game state (earned points, items, room layout) and a profile photo if you pick one from your gallery.',
					'Reminder and pet notifications are sent from our server as push notifications, which requires a push token.',
					'**Analytics:** PostHog (EU servers) and Google Firebase Analytics.',
					'**Data centre:** Supabase, Ireland (AWS eu-west-1).',
				]),
				h3(`${cap(K.en)} (grades 2-8; once released)`),
				ul([
					'**Who it is for:** children in grades 2-8 (about 7-14 years old). On first launch the app asks for an adult\'s consent; the consent panel sits behind a parental gate opened with a multiplication question. The parent accepts the [Terms of Use](/terms) and confirms having read and understood this policy and the [KVKK Information Notice](/kvkk). Cloud backup, analytics and ads do not start before consent; if the texts change, consent is asked again.',
					'**Account:** after consent a guest (anonymous) account is created. An adult may link a Google or (on iOS) Apple account, or create an account with their own email and a password; in that case the email address and account ID are processed. The password is stored only as an irreversible hash. The code sent to verify the email or reset the password is delivered through Resend, which receives only the email address and the text of the email. To prevent abuse, the time of code requests is kept for about a day together with a hash of the email and IP address. Linking an account, settings and "Tell us" are behind the parental gate.',
					'**Data processed:** the chosen grade and world, the look of the companion character and the name the child optionally gives it, completed lessons and stars, words learned and words found difficult, game scores, daily streak and a daily activity summary, exam results (type, themes, score, duration; answers written in an exam stay on the device); consent records (text version and date).',
					'**Not requested:** the child\'s name, date of birth, school, photo, location or contact details. The advertising ID is not collected (the advertising ID permission is blocked on Android); there is no messaging with other users. Read-aloud uses the device\'s own speech engine; the microphone is not used.',
					'**Subscription:** Premium is bought behind the parental gate through the App Store or Google Play. The store takes the payment; card details and the name or email of the store account never reach us. To verify the purchase we check the purchase token issued by the store with Apple or Google, and we store the following with the account: the store, the plan, this token or the transaction number, start and end dates, whether it renews, any free trial and discount offer used, and the date of the last check. We ask the store again from time to time whether the subscription is still active. For Premium we give as a gift, we keep the start and end dates and a short note.',
					'**Coupons:** if a coupon is entered on the Account page, we store with the account which coupon it was, when it was entered and when it was used, so that the discount or Premium period is applied to the right account and the coupon is not used beyond its limit. To prevent code guessing we also keep the time of failed attempts; the wrong code itself is not stored. These records are not used for advertising or profiling.',
					'**Ads (Android only, free version):** a full-screen ad may be shown through Google AdMob after a finished game, lesson or exam. If the child chooses, they may also watch a short ad to open a lesson or an extra exam, or to continue a game after running out of lives; that ad opens only when they tap the button. No ads appear during lessons and exams or when the app opens; there are no ads at all in Premium or on iPhone and iPad. Every ad request is marked as coming from a child, only ads suitable for general audiences (G) are requested, and personalisation is off: the child is not profiled and no interest-based ads are shown. Tapping an ad may open the advertiser\'s page or a store page outside the app.',
					'**Data processed for ads:** Google AdMob collects the IP address (which may also be used to estimate an approximate location), device information, the app set ID, interactions with the ad, and error and performance logs. It uses them to show the ad, limit how often ads appear, produce aggregated reports and prevent fraud. We do not send AdMob the child\'s progress, the name given to the companion character, the account ID or the email address. The number of ads shown is kept on the device to limit how often they appear. If you see an unsuitable ad, report it via "Tell us" on the Account page.',
					'**Analytics:** only if the parent separately allows it on the consent screen (the box starts unticked). Sent to PostHog (EU servers) with a random device ID; not linked to an account or email, IP addresses are not stored and no location is inferred. What is sent: screens opened, lesson, game and exam results, subscription steps (opening the subscription screen, the plan chosen, the fact that a coupon was used; the coupon code is not sent), the fact that an ad was shown, notification settings (on or off, reminder time), the fact that a notification or announcement was seen or tapped and that the rating window was requested, chosen grade and world, app version, device type (iOS/Android). Permission can be withdrawn in **Profile › Account**.',
					'**Tell us:** the message the parent writes, an optional email address, and with it the grade, world, number of completed lessons, app version and device type. If the account is deleted the message may be kept with the link to the person removed.',
					'**Daily reminder:** if a parent turns it on, the phone itself gives a reminder at the chosen time. The reminder is scheduled on the device and is not stored on our server; the time setting is sent only as part of analytics, if that permission has been given.',
					'**News and announcement notifications:** off by default; only an adult can turn them on, behind the parental gate. When turned on, the phone\'s notification address (push token) is obtained and stored with the account, together with the device type (iOS/Android), app version and date of the last update. Who receives a notification may be chosen by grade, whether the account is free or Premium, when the app was last opened, and app version. Notifications are delivered through Expo and then Google\'s notification service on Android or Apple\'s on iPhone and iPad; these providers receive the notification address, a random installation ID of the app on this device and the text of the notification, not the child\'s progress, the name given to the companion character or the email address. When turned off in **Profile › Account › Notifications**, the address is deleted from our server (if offline, the next time the app opens with a connection).',
					'**Account security emails:** when the password, email address or a sign-in method changes, a notice is sent to the account\'s email address. These emails protect the account and contain no advertising. To send them we record the type and time of the event and the recipient address; the address is removed from the record after sending.',
					'**Marketing emails:** only if an adult ticks a separate box, which starts unticked, on the consent screen or in **Profile › Account**, we may send messages about news, campaigns and discounts to the email address linked to the account. Not agreeing does not affect use of the app. The time of consent and refusal and the text version are stored. Consent can be withdrawn on the same page or through the "Unsubscribe" link in every message, which works even if the app has been deleted.',
					'**In-app announcements:** when each announcement was seen and whether its button was tapped are stored with the account, so that the same announcement is not shown again and we know how many people saw it.',
					'**Store rating:** Google Play\'s or the App Store\'s own rating window may open in the parent area. The rating and review go to the store; the app does not learn whether a rating was given.',
					'**Deletion:** **Profile › Account › Delete account and data** deletes the account, all progress in the cloud, the subscription and coupon records, the marketing email consent, the notification address and the records of announcements seen immediately, including the guest sign-in record. The sign-in record of a linked account (including the email and password hash) is deleted if the same account is not used in another of our apps. A linked Google or Apple account itself is not touched. Deleting the account does not cancel a store subscription; cancel it separately in your App Store or Google Play settings.',
					'**Data centre:** Supabase, Ireland (AWS eu-west-1).',
				]),
				h3('This website'),
				p('The site is hosted on Vercel. It uses no analytics or advertising cookies and loads no third-party resources (fonts, images, scripts); only your language choice is stored in your browser. The hosting provider keeps short-lived access logs (IP address, time, requested page) for security and operations.'),
			],
		},
		{
			id: 'aktarim',
			title: 'Who we share data with',
			blocks: [
				p(`We do not sell your data. In RecipeLink for Android the advertising ID is shared with Google only for ad measurement, and in ${K.en} for Android the data described in [section 6](#uygulamalar) is shared with Google only to show non-personalised ads; apart from that we do not share data with ad networks. We share it only with the service providers below, to the extent needed to provide the Services. They process data on our behalf and under their own security obligations; Google AdMob, however, is a separate data controller for the ad data it collects ([how Google uses this data](https://policies.google.com/technologies/partner-sites?hl=en)).`),
				table(
					['Provider', 'Purpose', 'Service', 'Location'],
					[
						['Supabase Inc. (AWS infrastructure)', 'Accounts and sign-in, database, file storage, server functions', 'All', 'Singapore, Germany, Ireland (per app above)'],
						['PostHog Inc.', 'Product analytics', `RecipeLink, PomoTails, ${K.en} (with parental consent)`, 'EU (Germany)'],
						['Google LLC – Firebase, Google Ads', `Analytics (not ${K.en}), ad measurement (RecipeLink Android only), Android push delivery`, `PomoTails, RecipeLink, ${K.en} (Android push delivery only, if a parent turns it on)`, 'USA and other countries'],
						['Google LLC – AdMob', 'Showing non-personalised ads (Android only, free version)', K.en, 'USA and other countries'],
						['Apple Inc.', `Sign in with Apple, iOS push delivery, subscription verification (${K.en})`, 'iOS apps', 'USA'],
						['Google LLC', `Sign in with Google, subscription verification (${K.en} for Android)`, `RecipeLink, FlickList, PomoTails, ${K.en}`, 'USA'],
						['Resend (Plus Five Five, Inc.)', 'Verification, password reset and account security emails; marketing emails with consent', K.en, 'USA'],
						['Expo (650 Industries Inc.)', 'Push delivery infrastructure', `RecipeLink, PomoTails, ${K.en} (if a parent turns it on)`, 'USA'],
						['OpenRouter Inc. and model providers', 'AI processing', 'RecipeLink, Mergen Studio', 'USA and the provider\'s country'],
						['Vercel Inc.', 'Web hosting (this site and Mergen Studio), link preview server', 'Website, Mergen Studio, RecipeLink', 'Global (US-based)'],
						['ipwho.is', 'Estimating country from IP address', 'RecipeLink', 'Outside Türkiye'],
						['TheTVDB', 'Show and movie catalogue', 'FlickList', 'USA'],
					],
				),
				p('Apart from these, we may disclose data in response to lawful requests from courts, prosecutors or competent authorities, to the extent required by law. The App Store and Google Play, where you download the apps, process data under their own privacy policies.'),
			],
		},
		{
			id: 'yurt-disi',
			title: 'International transfers',
			blocks: [
				p('Some of our providers are outside Türkiye, so your personal data is transferred abroad. Transfers follow Article 9 KVKK and the Regulation on the Procedures and Principles for Transferring Personal Data Abroad: for countries without an adequacy decision of the Turkish Personal Data Protection Board, appropriate safeguards such as the Board\'s **standard contracts** are used; where these cannot be provided, only the **incidental transfer** conditions listed in the Law apply (e.g. your explicit consent or necessity for performing a contract with you).'),
				p('For users in the EU/EEA, transfers outside Europe rely on the European Commission\'s Standard Contractual Clauses and/or adequacy decisions (e.g. the EU–US Data Privacy Framework).'),
			],
		},
		{
			id: 'saklama',
			title: 'Retention',
			blocks: [
				table(
					['Data', 'Period'],
					[
						['Account, profile and app content', 'As long as your account is open. When you delete your account it is removed from live systems and from backups within 30 days at the latest.'],
						['RecipeLink empty guest accounts', 'Deleted automatically after 30 days without content.'],
						['Analytics events', 'Up to 24 months, then deleted or anonymised.'],
						[`${cap(K.en)}: analytics events`, 'Up to 12 months.'],
						[`${cap(K.en)}: ad data`, 'We do not keep it on our servers; Google AdMob keeps it for the periods in its own policy. The ad counter on the device is removed when the app is deleted.'],
						[`${cap(K.en)}: subscription and coupon records`, 'For as long as the account is open; deleted when the account is deleted. The App Store or Google Play keeps payment and invoice records under its own policy.'],
						[`${cap(K.en)}: notification address`, 'Deleted when news notifications are turned off, when the account is deleted or when the provider reports that the address is no longer valid; if the app is never opened, deleted after 270 days at the latest.'],
						[`${cap(K.en)}: records of announcements seen`, 'Until the announcement or the account is deleted.'],
						[`${cap(K.en)}: "Tell us" messages`, 'Up to 2 years after the message is resolved; the link to the person is removed when the account is deleted.'],
						['Server and access logs', 'The infrastructure provider\'s short log rotation; until a security incident is closed if there is one; statutory periods remain reserved.'],
						['Report and block records (FlickList)', 'For the life of the account; up to 1 year after closure to prevent abuse.'],
						['Support messages and data protection requests', '2 years after the request is resolved.'],
					],
				),
				p('Data whose period has expired is deleted, destroyed or anonymised in line with the Turkish Regulation on the Deletion, Destruction or Anonymisation of Personal Data.'),
			],
		},
		{
			id: 'guvenlik',
			title: 'Security and data breaches',
			blocks: [
				ul([
					'All connections are encrypted with TLS (HTTPS).',
					'The database enforces row-level security (RLS): each user can only access their own data; community content is only as visible as intended.',
					'Passwords are stored as irreversible hashes; AI and admin keys live on the server, not in the app package.',
					'Admin access is limited to authorised people, and we collect no more data than needed (data minimisation).',
				]),
				p('If a data breach occurs, we notify the Turkish Personal Data Protection Board as soon as possible and within 72 hours at the latest (Article 12/5 KVKK), and the affected people within a reasonable time. No system is completely risk-free; if you notice anything suspicious, please contact us right away.'),
			],
		},
		{
			id: 'haklar',
			title: 'Your rights',
			blocks: [
				p('Under Article 11 KVKK you have the right to learn whether your personal data is processed and request information about it, to learn the purpose and whether it is used accordingly, to know the third parties it is transferred to in Türkiye or abroad, to request correction of incomplete or inaccurate data and erasure where the conditions are met, to request that these actions be notified to third parties, to object to a result against you arising from analysis by automated systems, and to claim compensation for damage caused by unlawful processing.'),
				p('If you are in the EU/EEA you also have, under the GDPR, the rights of access, rectification, erasure, restriction, data portability, objection and withdrawal of consent, and the right to lodge a complaint with your local data protection authority.'),
				p(`Send your request to [${COMPANY.email}](mailto:${COMPANY.email}), preferably from the email address registered to your account. We may ask for additional information to verify your identity. We resolve requests free of charge within 30 days at the latest. Application channels and your right to complain to the Board are described in the [KVKK Information Notice](/kvkk).`),
				p('You can also write to the same address to receive a copy of your data in a machine-readable format (JSON).'),
			],
		},
		{
			id: 'silme',
			title: 'Account and data deletion',
			blocks: [
				p('You can delete your account in the app settings; if you no longer have access to the app, use the [Account & data deletion](/delete-account) page. When your account is deleted, your profile, content, uploaded images and records linked to your analytics ID are deleted; records subject to a legal retention obligation are kept only for that period, with restricted access.'),
			],
		},
		{
			id: 'cocuklar',
			title: 'Children',
			blocks: [
				p('RecipeLink, FlickList, PomoTails and Mergen Studio are not directed at children under 13 and we do not knowingly collect personal data from them in these services (in EU countries the age set by local law applies). If you believe a child has given us data in these services, contact us and we will delete the account and data.'),
				p(`**${cap(K.en)}**, by contrast, is designed for children in grades 2-8 and is used only with a parent\'s consent. It processes as little of the child\'s data as possible: to keep learning progress, to apply the subscription bought or the coupon entered by the parent, to improve the app if the parent allows it, and to show non-personalised ads in the free version on Android. Details are in [section 6](#uygulamalar).`),
				ul([
					'The parent\'s consent is requested when the app opens; the consent panel, account linking, settings and "Tell us" are behind a parental gate.',
					'No ads are shown on iPhone or iPad. On Android, only the free version may show child-appropriate, non-personalised ads when leaving a finished game; the advertising ID is not collected and the child is not profiled.',
					'Purchases and the app\'s own links out of the app are only behind the parental gate. Ads are the exception: tapping an ad may open a page outside the app.',
					'Analytics depends on the parent\'s separate explicit consent and uses a random ID that is not linked to an account.',
					'We follow the rules of the Apple App Store Kids category and the Google Play Families policy.',
					'A parent can delete the child\'s data in the app at once or write to us to exercise their rights under Article 11 KVKK.',
				]),
			],
		},
		{
			id: 'cerezler',
			title: 'Cookies and device storage',
			blocks: [
				p('**This website** uses only strictly necessary technical means: your language choice is stored in your browser\'s local storage. No analytics, advertising or social media cookies are used. If such a tool is added in the future, a cookie banner asking for your prior consent will be shown and this policy will be updated.'),
				p('**The apps** use your device\'s storage to keep you signed in and remember your preferences (theme, language, notification settings etc.). This data is removed from your device when you uninstall the app.'),
			],
		},
		{
			id: 'iletisim-izni',
			title: 'Notifications and marketing messages',
			blocks: [
				p('App notifications (reminders, streak alerts, community notifications etc.) are part of the service; you can turn them off at any time in your device or app settings. ' + `In ${K.en} only an adult can turn notifications on; the daily reminder and news notifications are switched on and off separately.` + ' We do not send commercial emails or SMS without your consent. If you agreed, you can opt out free of charge and without giving a reason through the "Unsubscribe" link in every message. Verification codes and account security emails are not commercial messages.'),
			],
		},
		{
			id: 'degisiklik',
			title: 'Changes',
			blocks: [
				p('We may update this policy to reflect changes in the Services or the law. The current version is always on this page and the "Last updated" date above changes. We announce significant changes in the app or by email.'),
			],
		},
		{
			id: 'iletisim',
			title: 'Contact',
			blocks: [
				p(`Data controller: ${COMPANY.controller} (${COMPANY.brand}), ${COMPANY.city.en}. Email: [${COMPANY.email}](mailto:${COMPANY.email}). A postal address for written requests is provided on request.`),
			],
		},
	],
};

export const privacy = { tr, en };
