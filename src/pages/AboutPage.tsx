import React from 'react';
import { Layout } from '../components/Layout';
import { PdfIcon } from '../components/Icons';
import type { PageLangProps } from './HomePage';

const DOCS = {
  profilYayasan:
    'https://cdn.prod.website-files.com/65d366f7d479c791b52ba896/65dea978b88946fc906b7cea_PROFIL%20YAYASAN%20YAYASAN%20PURI%20ANAK%20SEMESTA%2050231211409988805.pdf',
  keputusanMenteri:
    'https://cdn.prod.website-files.com/65d366f7d479c791b52ba896/65deaa4bc3271f4fead27a45_KEPUTUSAN%20MENTERI%20HUKUM%20DAN%20HAK%20ASASI%20MANUSIA%20REPUBLIK%20INDONESIA.pdf',
  kementerianHukum:
    'https://cdn.prod.website-files.com/65d366f7d479c791b52ba896/65deaa1625551ca50d5040f4_KEMENTERIAN%20HUKUM%20DAN%20HAK%20ASASI%20MANUSIA%20%20REPUBLIK%20INDONESIA%20.pdf',
  sertifikatNotaris:
    'https://cdn.prod.website-files.com/65d366f7d479c791b52ba896/65dea97845bdfb050098749d_Sertifikat%20notaris.jpeg',
  npwp:
    'https://cdn.prod.website-files.com/65d366f7d479c791b52ba896/65dea978efa1ce2c6566ac28_Nomor%20Pokok%20Wajib%20Pajak%20(NPWP)%20YAYASAN%20PURI%20ANAK%20SEMESTA%20.pdf',
  report2023En:
    'https://cdn.prod.website-files.com/65d366f7d479c791b52ba896/666a44702e040719150ebcf1_Anual%20report%20Anak%20Kita%202023.pdf',
  report2023Id:
    'https://cdn.prod.website-files.com/65d366f7d479c791b52ba896/667b09c229b22edf98cf67b8_Anak%20Kita%20Laporan%20Tahunan%202023.pdf',
  report2023Ru:
    'https://cdn.prod.website-files.com/65d366f7d479c791b52ba896/666a4513cb1af66b09f5d3c8_%D0%93%D0%BE%D0%B4%D0%BE%D0%B2%D0%BE%D0%B8%CC%86%20%D0%BE%D1%82%D1%87%D0%B5%D1%82%20Anak%20Kita%202023.pdf',
  report2024:
    'https://cdn.prod.website-files.com/65d366f7d479c791b52ba896/67bf9e5eb618bd0d6731cead_31.12.24-Financial%20Statements%20of%20Yayasan%20Anak%20Semesta%20Part2.pdf',
};

export const AboutPage: React.FC<PageLangProps> = ({ lang }) => {
  const isId = lang === 'id';

  const secondaryDocs = isId
    ? [
        { label: 'Sertifikat notaris', href: DOCS.sertifikatNotaris },
        { label: 'Nomor Pokok Wajib Pajak (NPWP)', href: DOCS.npwp },
        { label: 'Anual report Anak Kita 2023', href: DOCS.report2023En },
        { label: 'Anak Kita Laporan Tahunan 2023', href: DOCS.report2023Id },
        { label: 'Anual report Anak Kita 2024', href: DOCS.report2024 },
      ]
    : [
        { label: 'Sertifikat notaris', href: DOCS.sertifikatNotaris },
        { label: 'Nomor Pokok Wajib Pajak (NPWP)', href: DOCS.npwp },
        { label: 'Anual report Anak Kita 2023', href: DOCS.report2023En },
        { label: 'Годовой отчет Anak Kita 2023 (RU)', href: DOCS.report2023Ru },
        { label: 'Anual report Anak Kita 2024', href: DOCS.report2024 },
      ];

  const mobileDocs = [
    {
      title: (
        <>
          Profil Yayasan <br />
          Yayasan Puri Anak Semesta
        </>
      ),
      href: DOCS.profilYayasan,
    },
    {
      title: (
        <>
          Keputusan Menteri Hukum Dan Hak <br />
          Asasi Manusia Republik Indonesia
        </>
      ),
      href: DOCS.keputusanMenteri,
    },
    {
      title: (
        <>
          Kementerian Hukum Dan Hak Asasi <br />
          Manusia Republik Indonesia
        </>
      ),
      href: DOCS.kementerianHukum,
    },
    ...secondaryDocs.map((d) => ({ title: d.label, href: d.href })),
  ];

  return (
    <Layout lang={lang} footerLineup={!isId}>
      {/* About Us + Our Mission */}
      <section className="section about1">
        <div className="warper">
          <div className="w-layout-blockcontainer container _100 w-container">
            <div className="about-250">
              <div className="_50-50 leg">
                <div>
                  <h1 className="caps">{isId ? <strong>Tentang Kami</strong> : 'About us'}</h1>
                  <p>
                    {isId
                      ? '“Anak Kita” merupakan organisasi nirlaba yang berpusat di Indonesia. Kami memimpin sebuah misi /gerakan “membuka hati” dengan memberikan “Rumah” kepada bayi / anak-anak terlantar/kurang beruntung serta ibu tunggal yang tidak memiliki siapapun untuk diharapkan bantuannya atau diandalkan.'
                      : 'Anak Kita is a non-profit organization based in Indonesia. We exist to bring down the rate of infanticide and child abandonment as well as to help desperate pregnant mothers.'}
                  </p>
                </div>
                <div className="pic a01" role="img" aria-label="Caregiver holding a smiling toddler" />
              </div>

              <div className="div-block-10 ak-justify-end">
                <h2 className="caps" style={{ fontSize: '48px', lineHeight: '64px' }}>
                  {isId ? <strong>Misi kami</strong> : 'Our mission'}
                </h2>
                {isId ? (
                  <p>
                    Sejaras dengan program gerakan kami yang tersemat pada nama resmi yayasan kami
                    <br />
                    <strong>Puri anak semesta «rumah bagi anak-anak sedunia»</strong>
                  </p>
                ) : (
                  <p>
                    Our action plan is embedded in the official name of our foundation
                    <br />
                    <strong>Puri Anak Semesta – «Home for the children of our world»</strong>
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section yellowline" aria-hidden="true" />

      {/* Why */}
      <section className="section why">
        <div className="warper">
          <div className="formw _008 _333" aria-hidden="true" />
          <div className="w-layout-blockcontainer container why w-container">
            <div className="_50pr">
              <h2 className="caps" style={{ fontSize: '48px', lineHeight: '64px' }}>
                {isId ? <strong>Mengapa</strong> : 'Why'}
              </h2>
              {isId ? (
                <p>
                  <strong>
                    Penelantaran anak baru lahir dan pembunuhan bayi di Indonesia saat ini berada
                    pada level bencana kemanusiaan. Setiap hari, bayi-bayi yang baru lahir
                    ditelantarkan, dan banyak sekali bayi-bayi tersebut ditemukan tewas di selokan,
                    sungai, atau tempat pembuangan sampah.
                    <br />
                    <br />
                    Meskipun diperlukan waktu beberapa generasi untuk mengatasi akar penyebab
                    masalah kelam ini, Yayasan Anak Kita melakukan apa yang bisa dilakukan untuk
                    meresponsnya saat ini.
                  </strong>
                </p>
              ) : (
                <p>
                  <strong>
                    Newborn child abandonment and infanticide in Indonesia currently stands at the
                    level of humanitarian catastrophe.
                  </strong>
                  <br />
                  Every day, newborn babies are being abandoned, and an outrageous number of them
                  are found dead in sewers, rivers, or garbage dumps.
                  <br />
                  <br />
                  While it will take generations to address the root cause of this dark issue Anak
                  Kita Foundation is doing what&apos;s possible to respond today.
                </p>
              )}
            </div>

            <div className="_50-50 leg">
              <div className="pic a2" role="img" aria-label="Children cared for by Anak Kita Foundation" />
              <div>
                {isId ? (
                  <>
                    <p>
                      Kami menciptakan pendekatan sistematis untuk menurunkan angka ini ke tingkat
                      minimum.
                      <br />
                      <br />
                      <strong>To prevent child abandonment:</strong>
                    </p>
                    <ul>
                      <li>
                        Kami sedang membangun “Rumah Aman” – tempat perlindungan bagi ibu hamil
                        tunggal yang berada dalam situasi kehidupan yang sulit.
                      </li>
                    </ul>
                    <p>
                      <strong>
                        Untuk mengasuh anak-anak yang tidak sempat tinggal bersama seorang ibu:
                      </strong>
                    </p>
                    <ul>
                      <li>
                        Kami sedang membangun “Rumah Evergreen” – panti asuhan yang fungsional dan
                        dirancang khusus yang dapat menampung hingga enam puluh anak dengan nyaman.
                      </li>
                      <li>
                        Kami mempromosikan budaya adopsi. Kami percaya bahwa keluarga memainkan
                        peran terbaik dalam meletakkan landasan nilai-nilai kemanusiaan sejati yang
                        kokoh serta psikologi yang sehat bagi seorang anak.
                      </li>
                    </ul>
                    <p>
                      Selain membangun sistem yang meminimalkan penelantaran anak baru lahir,
                      Yayasan Anak Kita juga berfungsi sebagai “Payung Besar” bagi organisasi sistem
                      asuh lainnya.
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      We create a systematic approach to bring this rate to an absolute minimum.
                      <br />
                      <br />
                      <strong>To prevent child abandonment:</strong>
                    </p>
                    <ul>
                      <li>
                        we are building “Safe Home” – a shelter for single expecting mothers in a
                        difficult life situation.
                      </li>
                    </ul>
                    <p>
                      <strong>
                        To care for those children, that didn’t get a chance to stay with a mother:
                      </strong>
                    </p>
                    <ul>
                      <li>
                        we are building “Evergreen home” – functional and specifically designed
                        orphanage that will be able to accommodate up to sixty children comfortably.
                      </li>
                      <li>
                        we are promoting a culture of adoption. We believe that family plays the
                        best role in laying down foundation for solid true human values along with
                        healthy psychology for a child.
                      </li>
                    </ul>
                    <p>
                      Apart from building a system that will bring newborn child abandonment to its
                      minimum, Anak Kita Foundation operates as a «Big Umbrella» to other foster
                      system organizations.
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>
          <div className="formw _004 _03" aria-hidden="true" />
        </div>
      </section>

      <section className="section brownline" aria-hidden="true" />

      {/* Who Are We */}
      <section className="whower">
        <div className="warper">
          <div className="w-layout-blockcontainer container _100 w-container">
            <div className="div-block-11-copy">
              <h2 className="caps" style={{ fontSize: '48px', lineHeight: '64px' }}>
                {isId ? <strong>Siapakah Kami?</strong> : 'Who are we'}
              </h2>
              {isId ? (
                <p>
                  Sesungguhnya, Kami hanyalah sekumpulan orang biasa. Kami seorang notaris,
                  penguasa, bidan dan pendeta. Kami berusia 50&apos;an dan masing-masing sudah
                  memiliki anak. Kami adalah para pemimpi. Akan tetapi, pada saat yang bersamaan,
                  kami juga sudah cukup lama berkecimpung dalam bidang ini sehingga kami tahu dan
                  paham terkait apa yang kami lakukan saat ini.
                  <br />
                  <br />
                  Kami merupakan para visioner dari sebuah “Rumah”, sebuah sistem, serta sebuah
                  infrastruktur yang dapat memberikan kekuatan, kenyamanan dan kesempatan yang adil
                  bagi anak-anak yang datang ke tempat kami karena kesulitan yang dialaminya. Kami
                  yakin bahwa melalui perawatan profesional, pendidikan, kekeluargaan ,dan cinta
                  &amp; kasih sayang dapat mengobati luka yang pernah dialaminya. Dalam Aksi ini
                  memerlukan hati yang tulus, keberanian, serta dedikasi yang tinggi. Namun, kami
                  yakin bahwa berbuat kebaikan dan merawat anak-anak ini adalah satu-satunya cara
                  untuk melanjutkan kehidupan kita sebagai seorang manusia sejati.
                </p>
              ) : (
                <p>
                  Really.., we are just a bunch of ordinary people. A notary, a businessman, midwife
                  and a priest. We are all in our fifties, we all have children of our own. We are
                  dreamers, but at the same time we’ve been around long enough to know what we are
                  doing.
                  <br />
                  <br />
                  <br />
                  We are visioners of a Home, a system, an community, that can give strong,
                  beautiful, fair chances to those children, who came here under difficult
                  circumstances. We believe that genuine and professional care, education, family
                  and simply Love can heal what was once broken..
                  <br />
                  <br />
                  This mission takes heart, courage, dedication. But we are convinced: being kind
                  and caring for our children is the only way to continue as a true human kind.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Legitimacy */}
      <section id="legitimacy" className="section leg">
        <div className="w-layout-blockcontainer container _100 w-container">
          <div className="div-block-12">
            <h2 className="caps center" style={{ fontSize: '48px', lineHeight: '64px' }}>
              Legitimacy
            </h2>

            {/* Desktop 3-column document preview grid */}
            <div className="gridleg">
              <div className="w-layout-vflex leg-doc">
                <img
                  src="/media/65dea0175858f2bdb3f7975e_A4_-_1.jpeg"
                  loading="lazy"
                  alt="Profil Yayasan Puri Anak Semesta document preview"
                />
                <div>
                  Profil Yayasan <br />
                  Yayasan Puri Anak Semesta
                </div>
                <a
                  href={DOCS.profilYayasan}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="download"
                >
                  Download
                </a>
              </div>

              <div className="w-layout-vflex leg-doc">
                <img
                  src="/media/65dea33adea283b40c77e2a6_A4_-_2.jpeg"
                  loading="lazy"
                  alt="Keputusan Menteri Hukum dan HAM document preview"
                />
                <div>
                  Keputusan Menteri Hukum Dan Hak <br />
                  Asasi Manusia Republik Indonesia
                </div>
                <a
                  href={DOCS.keputusanMenteri}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="download"
                >
                  Download
                </a>
              </div>

              <div className="w-layout-vflex leg-doc">
                <img
                  src="/media/65dea361316d175db79abea3_A4_-_3.jpeg"
                  loading="lazy"
                  alt="Kementerian Hukum dan HAM document preview"
                />
                <div>
                  Kementerian Hukum Dan Hak Asasi <br />
                  Manusia Republik Indonesia
                </div>
                <a
                  href={DOCS.kementerianHukum}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="download"
                >
                  Download
                </a>
              </div>
            </div>

            {/* Mobile unified icon list */}
            <div className="gocgrid2 mobonly">
              {mobileDocs.map((doc, idx) => (
                <div key={idx} className="w-layout-hflex flex-block-4">
                  <a
                    href={doc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-inline-block"
                    aria-label="Open document"
                  >
                    <div className="html-embed-5 w-embed">
                      <PdfIcon />
                    </div>
                  </a>
                  <div className="w-layout-vflex flex-block-5">
                    <div>{doc.title}</div>
                    <a
                      href={doc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="download"
                    >
                      Download
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop secondary documents & annual reports */}
            <div className="gocgrid2">
              {secondaryDocs.map((doc) => (
                <div key={doc.label} className="w-layout-hflex flex-block-4">
                  <a
                    href={doc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-inline-block"
                    aria-label={`Open ${doc.label}`}
                  >
                    <div className="html-embed-5 w-embed">
                      <PdfIcon />
                    </div>
                  </a>
                  <div className="w-layout-vflex">
                    <div>{doc.label}</div>
                    <a
                      href={doc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="download"
                    >
                      Download
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};
