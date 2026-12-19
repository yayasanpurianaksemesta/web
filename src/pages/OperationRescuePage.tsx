import React from 'react';
import { Layout } from '../components/Layout';
import type { PageLangProps } from './HomePage';

export const OperationRescuePage: React.FC<PageLangProps> = ({ lang }) => {
  const isId = lang === 'id';

  return (
    <Layout lang={lang} footerLineup={!isId}>
      <section className="section operation">
        <div className="warper">
          <div className="formw _00233" aria-hidden="true" />
          <div className="w-layout-blockcontainer container _100 w-container">
            <div className="_50-50 bu">
              <div className="pic l005" role="img" aria-label="Operation Rescue caregiving support" />
              <div className="ak-align-stretch">
                <div className="flex vert pl">
                  <h1>{isId ? 'AKSI PENYELAMATAN' : 'OPERATION RESCUE'}</h1>
                  <p>
                    {isId
                      ? 'Dengan kolaborasi dari komunitas lokal, pihak berwenang dan tempat penampungan, kami berada di garis depan, menjadi pioner dalam merespons/melakukan aksi cepat-tanggap ketika ditemukan seorang anak yang terlantar. Tim Misi penyelamatan kami mencakup tim yang luas di seluruh Indonesia dan merupakan tindakan evakuasi yang sudah terukur, baik dari segi dukungan medis maupun bantuan hukum.'
                      : 'With collaborative efforts of local communities, authorities and our shelters we are the front line of response, when an abandoned child is found. Our Operation Rescue includes an extensive team across this country, evacuation measures, medical and legal support.'}
                  </p>
                </div>
              </div>
            </div>

            <div className="div-block-9">
              {isId ? (
                <p>
                  Ketika ada bayi terlantar ditemukan, kami akan menghubungi Kepolisian atau para
                  pejabat terkait di Departemen Sosial setempat. Kami tidak hanya menerima bayi yang
                  ditemukan di Bali, tetapi juga dari Pulau Jawa dan Lombok.
                  <br />
                  <br />
                  Kami bekerja sama dengan organisasi pengasuhan anak lainnya, seperti panti asuhan
                  dan tempat-tempat penampungan.
                  <br />
                  <br />
                  Tim pengasuh kami yang tersertifikasi juga menjalankan layanan jasa transportasi
                  ke berbagai fasilitas kami di Bali.
                </p>
              ) : (
                <p>
                  When an abandoned infant is found we are contacted thru local police or social
                  department officers. Not only do we receive babies found in Bali, but from Java
                  and Lombok island as well.
                  <br />
                  <br />
                  We work in cooperation with other foster care organizations, such as orphanages
                  and shelters. Our team of qualified caregivers run transportation services to our
                  facilities in Bali.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};
