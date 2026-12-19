import React from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { FOUNDATION_EMAIL } from '../links';
import type { PageLangProps } from './HomePage';

export const BigUmbrellaPage: React.FC<PageLangProps> = ({ lang }) => {
  const isId = lang === 'id';
  const donatePath = isId ? '/in/mendonasikan' : '/donate';

  return (
    <Layout lang={lang} footerLineup={!isId}>
      <section className="section bigu">
        <div className="warper">
          <div className="formw _005" aria-hidden="true">
            Anak Kita Foundation
          </div>
          <div className="formw _0024" aria-hidden="true" />

          <div className="w-layout-blockcontainer container _100 w-container">
            <div className="_50-50 bu">
              <div className="plan-info">
                <div className="flex vert gap15">
                  <h1>
                    {isId ? (
                      <strong>Program “Payung Besar”</strong>
                    ) : (
                      <>
                        “BIG UMBRELLA” <br />
                        PROGRAM
                      </>
                    )}
                  </h1>
                  <p>
                    {isId
                      ? '“Anak Kita” berperan sebagai sebuah “Payung Besar” bagi lembaga anak nirlaba lainnya. Misi kami adalah untuk meningkatkan kualitas hidup yang layak bagi anak-anak terlantar/kurang beruntung di Indonesia. Dalam menjalankan program kepedulian kepada anak-anak ini kami menerapkan sistem manajemen, pelayanan dan program bantuan secara terstruktur di tempat penampungan ataupun panti asuhan.'
                      : 'Anak Kita operates as a Big Umbrella to other non-profit children’s institutions. Our mission is to upbring the level of living for underprivileged children in Indonesia. We do this by implementing our structured management, services, and support programs into shelters and orphanages.'}
                  </p>
                </div>
              </div>
              <div
                className="pic r05 ak-align-stretch"
                role="img"
                aria-label="Smiling children supported by Big Umbrella program"
              />
            </div>
          </div>

          <div className="w-layout-blockcontainer container w-container">
            {!isId && <h2 className="heading-3">Actions</h2>}
            <div className="program-grid">
              {/* 1. Food program */}
              <article className="product">
                <div className="pic foodprogram" role="img" aria-label="Children eating nutritious meals" />
                <div className="pr-info">
                  <h2>{isId ? <strong>Program Makanan</strong> : 'Food program'}</h2>
                  <p>
                    {isId
                      ? 'Pola makan yang buruk merupakan salah satu kekhawatiran besar dalam kesehatan utama yang dialami oleh anak-anak yang tinggal dalam sistem panti asuhan di Indonesia. Program pemberian makanan sehat bertujuan untuk meningkatkan kualitas dan memperbaiki status gizi menu harian untuk lembaga-lembaga yang tergabung dalam sistem panti asuhan. Kami menawarkan dan mensponsori “menu mingguan terpadu” berdasarkan ketersediaan bahan pangan setempat yang dapat diakses, memastikan bahwa anak-anak mendapat asupan protein yang cukup di setiap harinya yang bersumber dari ayam, telur, susu segar, tahu, dan tempe, serta sayur dan buah-buahan segar- SETIAP HARI.'
                      : 'Unacceptably poor eating is one of the major health concerns for the children living in the foster care system in Indonesia. Food program aims to upgrade and improve the nutritional status of daily menus for organizations in the foster system. We offer and sponsor a unified weekly menu based on accessible local supplies, making sure that all of our children get enough protein on every day basis sourced from chicken, eggs, fresh farmed milk, tofu, tempe as well as fresh vegetables and fruits - DAILY.'}
                  </p>
                  <Link to={donatePath} className="green w-button ak-place-end-start">
                    {isId ? 'Mendonasikan' : 'Donate'}
                  </Link>
                </div>
              </article>

              {/* 2. Dormitory needs */}
              <article className="product">
                <div className="pic dormitoryneeds" role="img" aria-label="Children in dormitory" />
                <div className="pr-info">
                  <h2>
                    {isId ? (
                      <strong>
                        <em>Keperluan Asrama/Panti Asuhan</em>
                      </strong>
                    ) : (
                      'Dormitory needs'
                    )}
                  </h2>
                  {isId ? (
                    <p>
                      Kesulitan utama yang secara umum dihadapi oleh lembaga-lembaga pengasuhan
                      seperti yayasan maupun panti asuhan di Indonesia adalah{' '}
                      <strong>
                        kemiskinan yang sangat buruk hingga tidak mampu memenuhi kebutuhan dasarnya
                        seperti
                      </strong>{' '}
                      listrik, air, dan gas. Dengan bantuan Departemen Sosial dan pihak berwenang
                      setempat lainnya, kami bekerja sama dengan berbagai organisasi yang mengalami
                      kesulitan yang sangat berat untuk menyediakan kebutuhan bagi mereka dan
                      anak-anak mereka yaitu apa yang di bagian dunia lain digolongkan sebagai
                      kebutuhan pokok demi menjaga pola hidup sehat seperti: tempat tidur, kasur,
                      linen, produk pembersih / sanitasi ,lemari es dan mesin cuci.
                    </p>
                  ) : (
                    <p>
                      Absolute majority of foster care institutions in Indonesia struggle in poverty
                      so bad that it has become a norm not being able to cover even basic needs such
                      as electricity and gas. With help of local Social Departments and other
                      authorities we work with organizations in severe desperation providing them
                      and their children with what in other parts of the world is considered as
                      basic necessities to maintain healthy living: beds, mattress, linens, cleaning
                      and hygiene products, refrigerators, washing machines.
                    </p>
                  )}
                  <Link to={donatePath} className="green w-button ak-place-end-start">
                    {isId ? 'Mendonasikan' : 'Donate'}
                  </Link>
                </div>
              </article>

              {/* 3. Human resource */}
              <article className="product">
                <div className="pic hr" role="img" aria-label="Caregivers and teachers supporting children" />
                <div className="pr-info">
                  <h2>{isId ? <strong>Sumber Daya Manusia</strong> : 'Human resource'}</h2>
                  <p>
                    {isId
                      ? 'Kami menyediakan mentor-mentor kami dari Sumber Daya Manusia (SDM) yang terlatih dan berpengalaman, seperti tenaga medis profesional, guru, pengajar dan tenaga terlatih, seperti pembantu dan serta pengasuh bayi secara teratur. Kami memahami bahwa bagian dari pelayanan ini kami memandang sebagai salah satu hal yang sangat penting guna menyediakan keselamatan yang mendasar, pelayanan kesehatan, serta cinta dan kasih sayang yang tulus.'
                      : 'We provide our menties with medical professionals, teachers, tutors and trained personnel, such as helpers and babysitters on a regular basis. We see this part of our service as probably one of the most important ones as it provides for basic safety, health care, but also genuine human love.'}
                  </p>
                  <Link to={donatePath} className="green w-button ak-place-end-start">
                    {isId ? 'Mendonasikan' : 'Donate'}
                  </Link>
                </div>
              </article>

              {/* 4. College scholarship */}
              <article className="product">
                <div
                  className="pic collegescholarship"
                  role="img"
                  aria-label="Students pursuing college scholarships"
                />
                <div className="pr-info">
                  <h2>{isId ? <strong>Beasiswa Pendidikan</strong> : 'College scholarship'}</h2>
                  <p>
                    {isId
                      ? 'Kami hadir untuk mendukung anak-anak kami yang cerdas dalam mencapai impian dan karir profesional mereka yang cemerlang. Kami menyediakan beasiswa baik secara penuh maupun sebagian seperti mensponsori pendidikan tingkat lanjut, jenjang pendidikan tinggi tingkat diploma/akademi dan universitas bagi para lulusan yang berbakat atau memiliki motivasi tinggi dari berbagai daerah di seluruh Indonesia.'
                      : 'We stand with our bright children on their path to pursue their dreams and professional careers. We provide full or partial College/University sponsorship to talented or highly motivated graduates across Indonesia.'}
                  </p>
                  <Link to={donatePath} className="green w-button ak-place-end-start">
                    {isId ? 'Mendonasikan' : 'Donate'}
                  </Link>
                </div>
              </article>

              {/* 5. Renovation, reconstruction or construction */}
              <article className="product">
                <div
                  className="pic renovation-reconstruction-or-construction"
                  role="img"
                  aria-label="Orphanage building renovation and playground"
                />
                <div className="pr-info">
                  <h2>
                    {isId ? (
                      <strong>Renovasi, Rekonstruksi, ataupun Konstruksi</strong>
                    ) : (
                      'Renovation, reconstruction or construction'
                    )}
                  </h2>
                  <p>
                    {isId
                      ? 'Kita memahami secara umum bahwa kondisi dari bangunan rumah panti asuhan maupun tempat penampungan mengalami kerusakan karena faktor umur bangunan, terkikis teriknya matahari dan musim hujan. Satu demi satu kami programkan untuk memperbaiki, membangun kembali setiap rumah ataupun per bagian seperti dapur, kamar mandi, dan lainnya. Kami berencana pula untuk membangun tempat bermain di luar ruangan, sarana pembelajaran, tempat tidur, dapur, serta kamar mandi dan sarana prasarana untuk menunjang kebutuhan mereka.'
                      : 'Wrecked by time, sun and rainy seasons, the majority of the orphanage buildings are in despair. One by one, we fix, renovate and rebuild every single house, kitchen and bathroom. We build outdoor playgrounds, equipping classes, bedrooms, kitchen and bathrooms with anything children might need.'}
                  </p>
                  <Link to={donatePath} className="green w-button ak-place-end-start">
                    {isId ? 'Mendonasikan' : 'Donate'}
                  </Link>
                </div>
              </article>

              {/* 6. Food waste solution */}
              <article className="product">
                <div
                  className="pic foodwaste"
                  role="img"
                  aria-label="Hospitality food waste recovery program"
                />
                <div className="pr-info light">
                  <h2>
                    {isId ? (
                      <strong>
                        Menawarkan Solusi untuk Sisa Makanan kepada Industri Perhotelan.
                      </strong>
                    ) : (
                      'Food waste solution for hospitality system'
                    )}
                  </h2>
                  {isId ? (
                    <p>
                      Kami menawarkan solusi yang efisien kepada pihak Hotel sehubungan dengan
                      penanganan sisa makanan <em>buffet</em>/prasmanan. Kami menawarkan kepada
                      pihak Hotel untuk bekerja sama dengan kami di bawah program “Payung Besar”
                      untuk meminimalkan sisa makanan yg terbuang di Hotel dan dengan sisi lain
                      berkontribusi dalam mendukung program makanan sehat kepada anak-anak
                      kekurangan gizi. Kami juga menyediakan jasa penjemputan sisa makanan prasmanan
                      setiap hari untuk memastikan standar keamanan pangan. Jika Anda melihat bahwa
                      Anda dapat berkontribusi dalam program ini, mari bergabung bersama kami untuk
                      tujuan mulia ini.
                    </p>
                  ) : (
                    <p>
                      We offer efficient food waste solution to the Hotels. Work with us under the
                      “Big Umbrella” program to minimize your food wasting and contribute in feeding
                      malnourished children. We provide daily buffet leftovers pick-ups to insure
                      food safety standards. If you see that you can contribute, please.
                    </p>
                  )}
                  <a
                    href={`mailto:${FOUNDATION_EMAIL}`}
                    className="brown w-button ak-place-end-start"
                  >
                    {isId ? 'Hubungi kami' : 'Contact us'}
                  </a>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};
