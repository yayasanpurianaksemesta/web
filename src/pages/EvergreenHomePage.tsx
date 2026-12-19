import React from 'react';
import { Layout } from '../components/Layout';
import type { PageLangProps } from './HomePage';

export const EvergreenHomePage: React.FC<PageLangProps> = ({ lang }) => {
  const isId = lang === 'id';

  return (
    <Layout lang={lang} footerLineup={!isId}>
      <section className="section everg">
        <div className="warper">
          <div className="formw _005" aria-hidden="true">
            Anak Kita Foundation
          </div>
          <div className="formw _00233" aria-hidden="true" />

          <div className="w-layout-blockcontainer container _100 evergreen w-container">
            <div className="_50-50 bu">
              <div className="plan-info">
                <h1>{isId ? <strong>RUMAH EVERGREEN</strong> : 'EVERGREEN HOME'}</h1>
                {isId ? (
                  <p>
                    “Rumah Kita” dibangun untuk anak-anak dan para ibu. Pada saat kami berkomitmen
                    untuk menjalankan berbagai kegiatan «Payung Besar», kami sedang dalam proses
                    membangun rumah milik sendiri. Proyek ini akan mampu menampung hingga seratus
                    anak dengan nyaman.
                  </p>
                ) : (
                  <p>
                    Our Home for children and mothers.
                    <br />
                    While committed to run «Big Umbrella» program operations, we are in the process
                    of building our own Home. This project will be able to accommodate up to one
                    hundred children comfortably.
                  </p>
                )}
              </div>
              <div
                className="pic r05 _07"
                role="img"
                aria-label="Evergreen Home courtyard architectural rendering"
              />
            </div>

            <div className="div-block-9">
              <p>
                {isId
                  ? 'Sebuah tim arsitek yang luar biasa telah mengajukan diri secara sukarela dan menyusun rencana untuk proyek yang sempurna dan elegan yang akan berdiri di atas lahan seluas 11.000 m2.'
                  : 'A team of amazing architects have volunteered and put together a plan for a flawless and elegant project that will stand on the plot of 11.000 m2.'}
              </p>

              <div className="w-embed-youtubevideo youtube ak-youtube-wrapper">
                <iframe
                  src="https://www.youtube.com/embed/r6SNF8EYQwE?rel=0&controls=1&autoplay=0&mute=0&start=0"
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                  loading="lazy"
                  title="Evergreen Home architectural presentation"
                />
              </div>

              <div className="div-block-17">
                <img
                  src="/media/65f30360aa6623e5517d86a8_WhatsApp_Image_2024-03-04_at_07.48.40.jpeg"
                  srcSet="/media/65f30360aa6623e5517d86a8_WhatsApp_Image_2024-03-04_at_07.48.40-p-500.jpeg 500w, /media/65f30360aa6623e5517d86a8_WhatsApp_Image_2024-03-04_at_07.48.40-p-800.jpeg 800w, /media/65f30360aa6623e5517d86a8_WhatsApp_Image_2024-03-04_at_07.48.40-p-1080.jpeg 1080w, /media/65f30360aa6623e5517d86a8_WhatsApp_Image_2024-03-04_at_07.48.40.jpeg 1280w"
                  sizes="(max-width: 767px) 100vw, (max-width: 991px) 68vw, 100vw"
                  loading="lazy"
                  alt="Evergreen Home circular pavilion architectural rendering"
                />
              </div>

              {isId ? (
                <p>
                  Setiap detail kecil dipikirkan secara matang dengan tujuan untuk mengakomodasi
                  kebutuhan ibu hamil, bayi, dan anak usia sekolah serta menciptakan sebuah rumah
                  yang aman dan nyaman. Rumah “Evergreen” akan dibangun dalam lingkungan hutan indah
                  di kawasan perbukitan Nusa Dua, hanya 5 menit dari pantai Pasir Putih dengan
                  ombaknya yang bergulir bergelombang. Tim yang terdiri dari <em>babysitter</em>{' '}
                  terlatih, tenaga medis profesional, tenaga spesialis untuk perawatan terinformasi
                  khusus trauma dengan pendekatan langsung secara personal, akan dibentuk secara
                  bersama-sama sebelum melakukan tindakan penyelamatan. Rumah yang sedang kami
                  bangun ini bukan seperti rumah panti asuhan lain yang penuh kesulitan dan
                  kekurangan. Dengan dukungan penuh dari masyarakat, kami sedang membangun sebuah
                  lembaga yang kuat dan mandiri demi masa depan cerah anak-anak kita. Proyek ini
                  akan mampu menampung hingga seratus anak dengan nyaman. Sejak saat di momen
                  pertama menerima seorang anak, kami akan 100% berkomitmen untuk bertanggung jawab
                  penuh, tidak hanya untuk kesehatannya, tetapi juga terhadap semua kemungkinan yang
                  dapat timbul dalam hidupnya. Kami sangat memahami bahwa setiap anak mempunyai
                  potensi yang luas atau tidak terbatas.
                </p>
              ) : (
                <p>
                  Every little detail was thought through with its purpose to accommodate the needs
                  of expecting mothers, infants and children of a school age and create a safe and
                  cozy home. Ever Green will hide in a gorgeous forest on the hill of Nusa Dua area,
                  just 5 minutes away from its white sand beaches and rolling waves.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};
