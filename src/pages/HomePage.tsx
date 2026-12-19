import React from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { HeartIcon, WhatsAppIcon } from '../components/Icons';

export interface PageLangProps {
  lang: 'en' | 'id';
}

const VOLUNTEER_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSfMb1A7FPhAMsZhaVhE5GWi22IAKHCP8Nfmo9OUkQdFRBOZBg/viewform';

export const HomePage: React.FC<PageLangProps> = ({ lang }) => {
  const isId = lang === 'id';

  return (
    <Layout lang={lang} footerLineup={!isId}>
      {/* Hero Section */}
      <section className="main-1">
        <div className="warper">
          <div className="formw _001" aria-hidden="true">
            Anak Kita Foundation
          </div>
          <div className="formw _002" aria-hidden="true" />
          <div className="formw _003" aria-hidden="true" />
          <div className="w-layout-blockcontainer container _100 w-container">
            <div className="_1block-flex">
              <h1 className="caps">{isId ? 'YAYASAN ANAK KITA' : 'Anak Kita Foundation'}</h1>
              {isId ? (
                <p className="w80">
                  Kami hadir untuk upaya mengurangi tingginya angka bayi dan anak-anak terlantar/kurang
                  beruntung dan juga membantu para ibu hamil yang mengalami kesulitan dan putus asa.
                </p>
              ) : (
                <p className="w80">
                  We exist to rescue abandoned children and help <br />
                  desperate pregnant mothers.
                </p>
              )}
              <Link to={isId ? '/in/mendonasikan' : '/donate'} className="green padding20 w-button">
                {isId ? 'Mendonasikan' : 'Donate'}
              </Link>
              {isId ? (
                <div className="p2 w60">
                  ”Anak Kita“ adalah sebuah organisasi nirlaba yang berpusat di Indonesia.
                </div>
              ) : (
                <>
                  <div className="p2 w60">Anak Kita is a non-profit organization, based in Indonesia</div>
                  <div className="p2 w60">Officially registered as Yayasan Puri Anak Semesta.</div>
                </>
              )}
              <a
                href="https://instagram.com/anakkita.foundation"
                target="_blank"
                rel="noopener noreferrer"
                className="_w-inst"
              >
                Instagram
              </a>
              <a
                href="https://facebook.com/anakkitafoundation"
                target="_blank"
                rel="noopener noreferrer"
                className="black-fb"
              >
                Facebook
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* We are here to help you */}
      <section className="section main2">
        <div className="w-layout-blockcontainer container w-container">
          <h2 className="caps mob" style={{ fontSize: '48px', lineHeight: '64px' }}>
            {isId ? (
              <strong>KAMI HADIR DISINI UNTUK MEMBANTU ANDA</strong>
            ) : (
              <>
                We are here
                <br />
                to help you
              </>
            )}
          </h2>
          <div className="heretohelp-grid">
            <div className="div-block-3" role="img" aria-label="Expecting mother portrait" />
            <div className="_2bl-flex ak-align-start">
              <h2 className="caps dt" style={{ fontSize: '48px', lineHeight: '64px' }}>
                {isId ? (
                  <strong>KAMI HADIR DISINI UNTUK MEMBANTU ANDA</strong>
                ) : (
                  <>
                    We are here
                    <br />
                    to help you
                  </>
                )}
              </h2>
              <p>
                {isId
                  ? 'Jika Anda seorang ibu hamil tapi (tidak menikah / tidak mempunyai pasangan ) dan Anda tidak memiliki siapa pun, yang dapat membantu Anda dan yang dapat diandalkan, Anda juga merasa tersesat dan putus asa, silahkan segera hubungi kami.'
                  : 'If you are expecting a child, not married, lost and desperate, please contact us immediately.'}
              </p>
              <a
                href="https://wa.me/+6282210273362"
                target="_blank"
                rel="noopener noreferrer"
                className="brown-wapp w-inline-block"
              >
                <div className="text-block-4">{isId ? 'Hubungi kami' : 'Contact Us'}</div>
                <div className="html-embed-6 w-embed">
                  <WhatsAppIcon />
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Our Action Plan */}
      <section className="section main3">
        <div className="warper">
          <div className="formw _008" aria-hidden="true" />
          <div className="formw _004" aria-hidden="true" />
          <div className="w-layout-blockcontainer container plans w-container">
            <div className="div-block-6">
              <h2 className="caps center mobhidden" style={{ fontSize: '48px', lineHeight: '64px' }}>
                {isId ? <strong>Rencana Aksi Penyelamatan</strong> : 'Our action plan'}
              </h2>

              {/* Row 1: Big Umbrella */}
              <div className="plan">
                <div className="plan-info">
                  <div className="flex vert gap15">
                    <h2>{isId ? 'PROGRAM “PAYUNG BESAR”' : '“BIG UMBRELLA” PROGRAM'}</h2>
                    <p>
                      {isId
                        ? 'Sebagai sebuah “Payung Besar” kami bekerja sama dengan berbagai organisasi nirlaba lain yang mengemban misi yang sama yaitu merawat anak-anak terlantar/kurang beruntung dengan menyediakan sebuah program dengan sistem dukungan khusus yang stabil / berkelanjutan.'
                        : 'As a “Big Umbrella” we stand with other non-profit organizations on their mission to care for underprivileged children by providing a system of specific and regular support programs.'}
                    </p>
                  </div>
                  <Link
                    to={isId ? '/in/actions/program-payung-besar' : '/actions/big-umbrella-program'}
                    className="_w-link-lin w-inline-block"
                  >
                    <div>{isId ? 'Baca selengkapnya' : 'Read more'}</div>
                  </Link>
                </div>
                <div className="pic r01" role="img" aria-label="Children in the Big Umbrella program" />
              </div>

              <div className="line-white" />

              {/* Row 2: Operation Rescue */}
              <div className="plan">
                <div className="pic l01" role="img" aria-label="Operation Rescue response team" />
                <div className="plan-info">
                  <div className="flex vert gap15">
                    <h2>{isId ? <strong>AKSI PENYELAMATAN</strong> : 'OPERATION RESCUE'}</h2>
                    <p>
                      {isId ? (
                        <em>
                          Dengan upaya bersama jaringan komunitas setempat, pihak berwenang dalam
                          pemerintahan, serta organisasi non-komersial lainnya, kami berada di garda
                          depan dalam memberikan aksi cepat-tanggap pada saat ditemukan anak
                          terlantar.
                        </em>
                      ) : (
                        'With collaborative efforts and a network of local communities, authorities and other non-commercial organizations we are the front line of response, when an abandoned child is found.'
                      )}
                    </p>
                  </div>
                  <Link
                    to={isId ? '/in/actions/aksi-penyelamatan' : '/actions/operation-rescue'}
                    className="_w-link-lin w-inline-block"
                  >
                    <div>{isId ? 'Baca selengkapnya' : 'Read more'}</div>
                  </Link>
                </div>
              </div>

              <div className="line-white" />

              {/* Row 3: Evergreen Home */}
              <div className="plan">
                <div className="plan-info">
                  <div className="flex vert gap15">
                    <h2>{isId ? 'RUMAH “EVERGREEN”' : 'EVERGREEN HOME'}</h2>
                    <p>
                      {isId
                        ? '“Rumah Kita” merupakan sebuah lingkungan yang aman bagi ibu dan anak. Kami memastikan bahwa sistem perawatan kami yang terverifikasi/ diperiksa sudah tersedia sebelum melakukan tindakan penyelamatan apapun.'
                        : 'Our Home is a safe environment for mothers and children. We make sure that our vetted care system is in place prior to any of the rescue actions.'}
                    </p>
                  </div>
                  <Link
                    to={isId ? '/in/actions/rumah-evergreen' : '/actions/evergreen-home'}
                    className="_w-link-lin w-inline-block"
                  >
                    <div>{isId ? 'Baca selengkapnya' : 'Read more'}</div>
                  </Link>
                </div>
                <div className="pic r02" role="img" aria-label="Evergreen Home architectural rendering" />
              </div>

              <div className="line-white" />

              {/* Row 4: Support a Mother */}
              <div className="plan">
                <div className="pic l02" role="img" aria-label="Mother holding her child" />
                <div className="plan-info">
                  <div className="flex vert gap15">
                    <h2>{isId ? <strong>Dukungan kepada Ibu</strong> : 'SUPPORT A MOTHER'}</h2>
                    <p>
                      {isId
                        ? 'Kami memimpin gerakan “membuka hati” untuk membantu para ibu hamil tunggal / sendirian yang sedang berada dalam situasi putus asa serta tidak memiliki siapapun yang dapat membantunya atau dapat diandalkannya.'
                        : 'We lead a heart opening movement of helping single pregnant mothers in desperate situations, who have no one to count or lean on.'}
                    </p>
                  </div>
                  <Link
                    to={isId ? '/in/actions/dukungan-kepada-ibu' : '/actions/support-a-mother'}
                    className="_w-link-lin w-inline-block"
                  >
                    <div>{isId ? 'Baca selengkapnya' : 'Read more'}</div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Join the Mission */}
      <section id="join" className="section dark-grey">
        <div className="w-layout-blockcontainer container w-container">
          <div className="_50-50-grid join">
            <div className="pic _003 ak-align-stretch" role="img" aria-label="Infant cared for by Anak Kita Foundation" />
            <div className="info-grid ak-align-start">
              <h2 className="caps opadding" style={{ fontSize: '48px', lineHeight: '64px' }}>
                {isId ? <strong>Bergabunglah dengan misi ini</strong> : 'Join the mission'}
              </h2>
              {isId ? (
                <p>
                  Satu kali sumbangan atau sumbangan rutin atau donasi bulanan dari setiap individu
                  akan dapat memenuhi sebagian besar biaya operasional “Anak Kita”. Jadi, jangan
                  remehkan kontribusi Anda!
                  <br />
                  <br />
                  Aliran donasi yang stabil dan terprediksi sangat penting bagi kami karena sangat
                  berguna untuk menyusun perencanaan, strategi, dan kegiatan operasional sehari-hari.
                </p>
              ) : (
                <p>
                  One-time or monthly recurring donations from individuals cover for the majority of
                  Anak Kita’s operations.
                  <br />
                  <br />
                  Please do not underestimate your contribution! Stable and predictable donation
                  flow is vital for us, as it provides for planning, strategy and day-to-day
                  operations
                </p>
              )}
              <Link to={isId ? '/in/mendonasikan' : '/donate'} className="green w-button">
                {isId ? 'Donasikan' : 'Donate'}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Adopt an Orphanage & Your Story Matters */}
      <section className="section _100padding">
        <div className="w-layout-blockcontainer container w-container">
          <div className="_50-50-grid">
            <div className="ywllow-block">
              <h2>
                {isId ? (
                  <strong>Panduan Memilih Yayasan atau Panti Asuhan</strong>
                ) : (
                  'Adopt an orphanage'
                )}
              </h2>
              <p className="paragraph">
                {isId ? (
                  <em>
                    Jika Anda seorang pebisnis, Anda dapat memilih sendiri sebuah yayasan atau panti
                    asuhan yang ingin Anda bantu. Perusahaan Anda dapat memberikan kontribusi dengan
                    memberikan donasi/sumbangan secara langsung kepada semua organisasi yang
                    bergerak dalam upaya-upaya perawatan anak-anak terlantar /kurang beruntung.
                    Hubungi kami…
                  </em>
                ) : (
                  'If you are a business you can literally adopt an orphanage. Your company can make a direct and measurable contribution for an entire organization that provides care to underprivileged children.'
                )}
              </p>
              <a href="mailto:anakkita.foundation@gmail.com" className="brown w-button">
                {isId ? 'Hubungi Kami' : 'Contact Us'}
              </a>
            </div>

            <div className="ywllow-block">
              <h2>
                {isId ? <strong>Kisah Anda Sangat Penting!!</strong> : 'Your story matters'}
              </h2>
              <p className="paragraph">
                {isId ? (
                  <>
                    Menjadi seorang <em>influencer</em> membuat Anda memiliki banyak pintu peluang/
                    kesempatan. Mungkin Anda memiliki <em>channel</em> YouTube? Ataupun Anda
                    memiliki pengikut di <em>platform</em> sosial lainnya. Jika Anda ingin
                    berkontribusi, bergabunglah dengan kami, kunjungi anak-anak kami. Kemudian,
                    buatlah sebuah kisah dengan melihat mereka secara langsung dan kisahkan
                    pengalaman kunjungan Anda kepada dunia. Bergabunglah bersama kami ....
                  </>
                ) : (
                  'Being an influencer opens up so many doors! Maybe you have a YouTube channel, or other social platform’s audience. If you want to give back, join us, come visit our children, create a story through your own eyes and tell the world about it.'
                )}
              </p>
              <a
                href="https://instagram.com/anakkita.foundation"
                target="_blank"
                rel="noopener noreferrer"
                className="brown w-button"
              >
                {isId ? 'Bergabunglah bersama kami' : 'Contact Us'}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Volunteer Banner */}
      <section className="section">
        <div className="w-layout-blockcontainer container w-container">
          <div className="_50-50-grid brw">
            <div className="pic _006" role="img" aria-label="Volunteer smiling with children" />
            <div className="info-grid paddind30 ak-align-start">
              <h2>
                {isId ? (
                  <strong>Selamat bergabung dalam keluarga kami</strong>
                ) : (
                  'You are welcome into our family'
                )}
              </h2>
              <p>
                {isId
                  ? 'Jadilah seorang relawan! tenaga pendidik atau pengajar / guru , tenaga medis profesional, designer/ perancang, apapun kemampuan Anda ataupun latar belakang yang Anda miliki, akan sangat berarti bagi kami dan kami sangat menghargainya! Kami sangat membutuhkan Anda.'
                  : 'Become a volunteer! Teachers, medical professionals, designers, whatever skills or background you have – it can always be useful and appreciated! We need you.'}
              </p>
              <a
                href={VOLUNTEER_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="blue w-button"
              >
                {isId ? <strong>Mengisi Formulir</strong> : 'Fill the form'}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Final Heart CTA */}
      <section className="section dark">
        <div className="w-layout-blockcontainer container w-container">
          <div className="centerf">
            <div className="flex withheart">
              {isId ? (
                <p>
                  Misi ini memerlukan perasaan, keberanian serta upaya bersama masyarakat. <br />
                  Kami sangat menghargai apapun bentuk dukungan Anda.
                </p>
              ) : (
                <p>
                  This mission takes heart, courage and community effort.
                  <br />
                  We deeply appreciate any of your support.
                </p>
              )}
              <div>
                <div className="w-embed">
                  <HeartIcon />
                </div>
              </div>
            </div>
            <Link to={isId ? '/in/mendonasikan' : '/donate'} className="green w-button">
              {isId ? 'Donasi' : 'Donate'}
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};
