import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import Seo from '@/components/Seo';
import { useLang } from '@/i18n/LanguageContext';
import { COMPANY, KIDS_APP } from '@/content/site';

// Kampanya e-postasındaki "Abonelikten çık" bağlantısının sonuç sayfası. Abonelik bağlantıya basınca sunucuda kapanır,
// bu sayfa yalnızca sonucu gösterir. Bağlantı tanınmadıysa ?error=1 ile gelir.
function UnsubscribePage() {
	const { t } = useLang();
	const [failed, setFailed] = useState(false);
	// ?list=report: haftalık çalışma raporu; yoksa kampanya e-postaları.
	const [report, setReport] = useState(false);
	useEffect(() => {
		const q = new URLSearchParams(window.location.search);
		setFailed(q.has('error'));
		setReport(q.get('list') === 'report');
	}, []);
	const title = failed ? t({ tr: 'Bağlantı tanınmadı', en: 'Link not recognised' }) : report ? t({ tr: 'Haftalık rapor kapatıldı', en: 'Weekly report turned off' }) : t({ tr: 'Abonelikten çıktın', en: 'You are unsubscribed' });

	return (
		<div className="min-h-screen bg-mergen-dark">
			<Seo title={`${t({ tr: 'E-posta aboneliği', en: 'Email subscription' })} · ${COMPANY.brand}`} description={t({ tr: 'Kampanya e-postalarından çıkma sayfası.', en: 'Marketing email opt-out page.' })} />
			<Helmet>
				<meta name="robots" content="noindex" />
			</Helmet>
			<section className="mx-auto max-w-xl px-6 pb-24 pt-40 text-center">
				<h1 className="mb-6 text-4xl font-bold text-white">{title}</h1>
				<p className="text-lg leading-relaxed text-gray-400">
					{failed
						? t({
								tr: 'Hesap silinmiş ya da bağlantı eksik kopyalanmış olabilir. E-posta almaya devam ediyorsan bize yaz, aboneliğini biz kapatalım:',
								en: 'The account may have been deleted or the link copied incompletely. If you still receive emails, write to us and we will unsubscribe you:',
							})
						: report
							? t({
									tr: 'Haftalık çalışma raporu artık gelmeyecek. Fikrini değiştirirsen uygulamada Ebeveyn bölümünden yeniden açabilirsin.',
									en: 'The weekly study report will no longer be sent. If you change your mind, you can turn it back on in the parent area of the app.',
								})
							: t({
								tr: `${KIDS_APP.tr} sana artık kampanya ve yenilik e-postası göndermeyecek. Doğrulama kodu ve hesap güvenliği e-postaları gelmeye devam eder. Fikrini değiştirirsen uygulamada Profil › Hesap sayfasından yeniden açabilirsin.`,
								en: `${KIDS_APP.en} will no longer send you marketing emails. Verification codes and account security emails will still arrive. If you change your mind, you can turn them back on in the app under Profile › Account.`,
							})}
				</p>
				{failed ? (
					<a href={`mailto:${COMPANY.email}`} className="mt-6 inline-block text-lg font-medium text-mergen-accent underline">
						{COMPANY.email}
					</a>
				) : null}
			</section>
		</div>
	);
}

export default UnsubscribePage;
