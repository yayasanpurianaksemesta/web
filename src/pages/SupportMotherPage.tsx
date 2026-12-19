import React from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { HotlineIcon, StrategyIcon } from '../components/Icons';
import type { PageLangProps } from './HomePage';

export const SupportMotherPage: React.FC<PageLangProps> = ({ lang }) => {
  const isId = lang === 'id';
  const donatePath = isId ? '/in/mendonasikan' : '/donate';

  return (
    <Layout lang={lang} footerLineup={!isId}>
      {/* Hero & context */}
      <section className="section suppor6tm">
        <div className="warper">
          <div className="formw _0023ww" aria-hidden="true" />
          <div className="formw _005-copy" aria-hidden="true">
            Anak Kita Foundation
          </div>
          <div className="w-layout-blockcontainer container _100 w-container">
            <div className="_50-50 bu sm">
              <div className="plan-info support">
                <h1>
                  {isId ? <strong>Dukungan untuk Sang Ibu</strong> : 'SUPPORT A MOTHER'}
                </h1>
                {isId ? (
                  <p>
                    Kami memimpin gerakan “membuka hati” untuk membantu ibu hamil tunggal yang
                    mengalami kesulitan dan putus asa, yang tidak memiliki siapapun untuk diharapkan
                    bantuannya dan dapat diandalkan.
                    <br />
                    <br />
                    Tujuan utama kami adalah meminimalkan penelantaran anak.
                  </p>
                ) : (
                  <p>
                    We lead a heart opening movement of helping single expecting mothers in
                    desperate situations, who have no one to count or lean on.
                    <br />
                    <br />
                    Our goal is to bring child abandonment to an absolute minimum
                  </p>
                )}
              </div>
              <div
                className="pic r05 _01"
                role="img"
                aria-label="Mother and infant supported by Anak Kita Foundation"
              />
            </div>

            <div className="_60lr">
              {isId
                ? 'Kami memimpin gerakan “membuka hati” untuk membantu ibu hamil tunggal yang mengalami kesulitan dan putus asa, yang tidak memiliki siapapun untuk diharapkan bantuannya dan dapat diandalkan. Tujuan utama kami adalah meminimalkan penelantaran anak. Meskipun inovasi kesehatan reproduksi telah memecahkan berbagai masalah di beberapa wilayah di dunia, tetapi di wilayah lain, banyak perempuan masih mengalami kesulitan karena berjuang menghadapi kehamilan secara tidak terduga dan tidak diharapkan.'
                : 'While reproductive innovations solve a wide spectrum of problems in some parts of our world in others - women are still struggling with unexpected and unwanted pregnancies.'}
            </div>

            <div className="plan">
              <div
                className="pic l005 _02"
                role="img"
                aria-label="Expecting mother portrait"
              />
              <div className="ak-align-stretch">
                <div className="flex vert pl">
                  {isId ? (
                    <>
                      <p>
                        Berlatar belakang faktor agama dan keyakinan masyarakat, hukum di Indonesia
                        melarang tindakan aborsi kecuali ditemukan adanya indikasi medis yang dapat
                        membahayakan kesehatan ibu atau jika terbukti secara hukum bahwa kehamilan
                        tersebut sebagai akibat dari tindakan pelecehan ataupun kekerasan seksual.
                        Di Indonesia, kasus kehamilan di luar nikah sangat dihakimi, mendapat stigma
                        buruk dan dianggap sebagai aib.
                      </p>
                      <p>
                        Ibu hamil tunggal dalam banyak kasus ditolak oleh keluarga mereka sendiri
                        dan terpaksa harus meninggalkan rumah karena dipandang telah mempermalukan
                        nama baik keluarga. Jumlah kehamilan dan kelahiran yang tidak diharapkan
                        dipandang sebagai sebuah bencana besar.
                      </p>
                    </>
                  ) : (
                    <>
                      <p>
                        Indonesian law prohibits abortion, unless there is a medical threat to a
                        woman&apos;s health or if the fact of sexual violation has been proven.
                      </p>
                      <p>
                        Pregnancy outside of the marriage is heavily judged, stigmatized here and
                        considered as a disgrace. Single expecting mothers in most cases are
                        rejected by their families and forced to leave their homes due to shame. The
                        number of unwanted pregnancies and births is catastrophic.
                      </p>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlight Statement Band */}
      <section className="section">
        <div className="w-layout-blockcontainer container-3 w-container">
          <p className="paragraph-4">
            {isId ? (
              'Setiap hari, bayi-bayi yang baru lahir ditelantarkan dan banyak bayi ditemukan tewas di selokan, sungai, atau tempat pembuangan sampah.'
            ) : (
              <>
                Every day, newborn babies are being abandoned, <br />
                an outrageous number of them are found dead in sewers, rivers, or garbage dumps.
              </>
            )}
          </p>
        </div>
      </section>

      {/* Rumah Ibu Story */}
      <section className="section brlock">
        <div className="w-layout-blockcontainer container _100 ud100 w-container">
          <div className="_25prl">
            <div>
              {isId ? (
                <p>
                  Meskipun diperlukan waktu beberapa generasi untuk mengatasi akar penyebab masalah
                  kelam ini, “Yayasan Anak Kita” akan melakukan apapun yang bisa dilakukan untuk
                  meresponnya saat ini.
                  <br />
                  <br />
                  Kami membangun “Rumah Aman” untuk memberikan tempat tinggal untuk ibu hamil yang
                  sedang menantikan kelahiran anaknya di tempat yang damai, kesediaan bahan makanan
                  maupun perawatan medis kepada ibu hamil tunggal dan melebihi perawatan dasar, juga
                  memberikan dukungan dan menerima mereka dengan tangan terbuka sebagai seorang
                  manusia.
                </p>
              ) : (
                <p>
                  While it will take generations to address the root cause of this dark issue Anak
                  Kita Foundation is doing what&apos;s possibleto respond today.
                  <br />
                  <br />
                  We are building &quot;Rumah Ibu&quot; - a house specifically for a pregnant
                  mothers in desperate life situation.
                  <br />
                  <br />
                  We provide expecting mothers with peaceful living space, food, medical care, but
                  more than anything - basic human care, sisterhood, support and acceptance.
                  <br />
                  <br />
                  There is no time limit on staying with us. Mother can stay at Rumah Ibu after the
                  birth to recover as long as she needs to.
                  <br />
                  <br />
                  We understand that dignity and financial safety is the priority for any mother
                  with a child. We provide safe jobs and employment, as a big part of our support
                  system. Whether it is a juice or jamu making out of Rumah Ibu or employment at the
                  villa complex, cafe or a restaurant- we guarantee decency and safety.
                  <br />
                  <br />
                  Being a single mother and working with a breastfeeding infant is extremely
                  challenging. Our mothers can place their babies in care of our nursery, while
                  going to work during the day.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Systematic approach (Purple) */}
      <section className="section purple">
        <div className="w-layout-blockcontainer container _100 w-container">
          <h2 className="center" style={{ fontSize: '40px', lineHeight: '1.25em' }}>
            {isId ? (
              <>
                “Rumah yang Aman” bukan sekadar tempat berlindung – ini adalah sebuah pendekatan
                sistematis kepada bayi yang baru lahir. <br />
                Jika ditemukan kasus penelantaran anak:
              </>
            ) : (
              <>
                “Safe Home” is not merely a shelter - it is a systematic approach <br />
                to a newborn child abandonment issue:
              </>
            )}
          </h2>

          <div className="_50-50 icos">
            <div className="w-layout-vflex ico-txt">
              <div className="html-embed-3 w-embed">
                <HotlineIcon />
              </div>
              {isId ? (
                <>
                  <div>
                    Kami memiliki <em>Hotline</em>
                  </div>
                  <ul className="list">
                    <li>Menawarkan konsultasi dan terapi psikologi</li>
                    <li>Kami bekerja sama dengan keluarga ibu untuk menerima kondisi saat ini</li>
                  </ul>
                </>
              ) : (
                <div>We run a hotline to provide support or address urgent issues</div>
              )}
            </div>

            <div className="w-layout-vflex ico-txt">
              <div className="html-embed-4 w-embed">
                <StrategyIcon />
              </div>
              <div>
                {isId
                  ? 'Kami menawarkan rencana-rencana secara individu agar sang ibu dapat tinggal bersama dengan anaknya, termasuk dalam melamar pekerjaan.'
                  : 'We offer individual strategies including employment or job placement'}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section pprl-blue" aria-hidden="true" />

      {/* Safe Home Specs & Architectural Floorplans */}
      <section className="section bl-s">
        <div className="w-layout-blockcontainer container _100 ud100 w-container">
          <div className="_50-50 supn">
            <div className="mobhidden" />
            <div>
              <h2 style={{ fontSize: '48px', lineHeight: '64px' }}>
                {isId ? 'Rumah yang Aman' : 'SAFE HOME'}
              </h2>
              <p className="ud40">
                {isId
                  ? 'Untuk saat ini tempat penampungan kami berada di atas tanah seluas 1 are yang terletak di daerah Gianyar, Bali, Indonesia.'
                  : 'The goal of our program and Shelter specifically is to bring a rate of child abandonment to an absolute minimum.'}
              </p>
            </div>
          </div>

          {isId ? (
            <p className="rsp40">
              Terdiri dari :
              <br />2 Lantai seluas 140m²
              <br />3 kamar tidur, 2 kamar mandi
              <br />
              teras dan halaman belakang yang kecil.
              <br />
              <strong>
                <br />
                Total yang diperlukan untuk pembangunan rumah tersebut yakni Rp770.000.000,00 (Tujuh
                ratus tujuh puluh juta rupiah).
                <br />
                <br />
                Saat ini kami baru membayar uang muka sebesar Rp200.000.000,00 (Dua ratus juta
                rupiah).
                <br />
                <br />
                Kami masih memerlukan dana sekitar Rp570.000.000 (Lima ratus tujuh puluh juta
                rupiah) untuk melunasi rumah tersebut.
              </strong>
            </p>
          ) : (
            <p className="rsp40">
              Our shelter is being built on 1 are of land in Gyaniar, Bali, Indonesia.
              <br />2 floors = 140 m
              <br />2 large bedrooms
              <br />2 bathrooms
              <br />1 terrace and small backyard
              <br />2 Balconies
              <br />
              Washing and Drying facilities
              <br />
              Parking area
              <br />
              <br />
              Total cost of the building is 770.000.000 Rp. We have paid a down payment of
              200.000.000 Rp. 570.000.000 Rp. is still to be funded in order to finish the Shelter.
              <br />
              Living room
              <br />
              Dining Room
              <br />
              Hall
              <br />
              Counseling Room
              <br />
              Outdoor Kitchen
              <br />
              Washing and Drying facilities
              <br />
              Parking area
              <br />
              <br />
              <br />
              Total cost of the building is 770.000.000 Rp. We have paid a down payment of
              200.000.000 Rp. 570.000.000 Rp. is still to be funded in order to finish the Shelter.
            </p>
          )}

          <img
            src="/media/65de435b06f9e02ea59df8ef_map1.png"
            srcSet="/media/65de435b06f9e02ea59df8ef_map1-p-500.png 500w, /media/65de435b06f9e02ea59df8ef_map1-p-800.png 800w, /media/65de435b06f9e02ea59df8ef_map1-p-1080.png 1080w, /media/65de435b06f9e02ea59df8ef_map1.png 1100w"
            sizes="(max-width: 479px) 92vw, (max-width: 767px) 90vw, (max-width: 991px) 80vw, (max-width: 1341px) 82vw, 1100px"
            loading="lazy"
            alt="Safe Home architectural floor plan — level 1"
            className="pl"
          />

          <img
            src="/media/65de435b46a6eed72b7589e6_map2.png"
            srcSet="/media/65de435b46a6eed72b7589e6_map2-p-500.png 500w, /media/65de435b46a6eed72b7589e6_map2-p-800.png 800w, /media/65de435b46a6eed72b7589e6_map2-p-1080.png 1080w, /media/65de435b46a6eed72b7589e6_map2.png 1100w"
            sizes="(max-width: 479px) 92vw, (max-width: 767px) 90vw, (max-width: 991px) 80vw, (max-width: 1341px) 82vw, 1100px"
            loading="lazy"
            alt="Safe Home architectural floor plan — level 2"
            className="pl"
          />

          <p className="paragraph-5">
            {isId
              ? 'Anda atau perusahaan Anda dapat berkontribusi langsung dengan cara memberikan donasi bukan hanya dalam pembangunan “Rumah Aman” bagi para ibu yang membutuhkan, tetapi juga dapat berkontribusi untuk hal-hal lainnya yang dapat mendukung berjalannya program-program kami serta membantu menanggulangi kasus penelantaran anak di negara Indonesia ini'
              : 'You or your company can make a direct and measurable contribution not only to build a shelter for mothers in need but also for the systematic program and approach that address the very dark issue of child abandonment on a national level in Indonesia.'}
          </p>

          <div className="center">
            <Link to={donatePath} className="green w-button">
              {isId ? 'MENDONASIKAN' : 'Donate'}
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};
