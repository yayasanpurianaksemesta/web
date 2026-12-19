import React, { useState } from 'react';
import { Layout } from '../components/Layout';
import { HeartIcon } from '../components/Icons';
import { PAYPAL_DONATION_URL } from '../links';
import type { PageLangProps } from './HomePage';

const BANK_ACCOUNT = '0248-01-009848-56-6';
const USDT_ADDRESS = 'TUnUB5iGoo6BaTbjEViKqsqR1HrCuSJj4t';

export const DonatePage: React.FC<PageLangProps> = ({ lang }) => {
  const isId = lang === 'id';
  const [copyResult, setCopyResult] = useState<{
    key: 'bank' | 'crypto';
    copied: boolean;
  } | null>(null);

  const handleCopy = async (key: 'bank' | 'crypto', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopyResult({ key, copied: true });
    } catch {
      setCopyResult({ key, copied: false });
    }
  };

  const copyLabel = isId ? 'Salin' : 'Copy';
  const copyMessage = copyResult?.copied
    ? (isId ? 'Disalin ke papan klip.' : 'Copied to clipboard.')
    : (isId ? 'Pilih dan salin teks secara manual.' : 'Select and copy the text manually.');

  return (
    <Layout lang={lang} footerLineup={!isId}>
      <section className="section donate">
        <div className="warper">
          <div className="formw _005" aria-hidden="true">
            Anak Kita Foundation
          </div>
          <div className="formw _00233" aria-hidden="true" />

          <div className="w-layout-blockcontainer container _100 donate w-container">
            {/* Top Hero + YouTube Video */}
            <div className="_50-50 dnt">
              <div className="div-block-15 ak-align-stretch">
                <h1 className="heading-4 caps">
                  {isId ? 'YAYASAN ANAK KITA' : 'Anak Kita Foundation'}
                </h1>
                {isId ? (
                  <p className="paragraph-6">
                    Kami hadir untuk menyelamatkan anak-anak terlantar/kurang beruntung dan membantu
                    para ibu hamil yang mengalami kesulitan dan putus asa.
                  </p>
                ) : (
                  <>
                    <p className="paragraph-6">
                      We exist to rescue abandoned children and help <br />
                      desperate pregnant mothers.
                    </p>
                    <div className="text-block-5">
                      Anak Kita is a non-profit organization, based in Indonesia
                      <br />
                      Officially registered as Yayasan Puri Anak Semesta.
                    </div>
                  </>
                )}
              </div>

              <div className="video">
                <div className="w-embed-youtubevideo ak-youtube-wrapper">
                  <iframe
                    src="https://www.youtube.com/embed/Bt4tusq8xcw?rel=0&controls=1&autoplay=0&mute=0&start=0"
                    allow="autoplay; encrypted-media"
                    allowFullScreen
                    title="Anak Kita Foundation"
                  />
                </div>
              </div>
            </div>

            {/* Online Payment Gateways */}
            <div className="div-block-33">
              <div className="text-block-5 cntr">
                {isId ? (
                  <>
                    MENDONASIKAN
                    <br />
                    YAYASAN ANAK KITA
                  </>
                ) : (
                  <>
                    Donate to
                    <br />
                    Anak Kita Foundation
                  </>
                )}
              </div>
              <a
                href={PAYPAL_DONATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rbut ppl w-button"
              >
                Donate with PayPal
              </a>
              <a
                href="https://wise.com/pay/me/irinak1845"
                target="_blank"
                rel="noopener noreferrer"
                className="rbut wise w-button"
              >
                Donate with Wise
              </a>
              <a
                href="https://donorbox.org/anak-kita-foundation"
                target="_blank"
                rel="noopener noreferrer"
                className="rbut dbx w-button"
              >
                Donate with DonorBox
              </a>
            </div>

            {/* Heart & Direct Transfer Methods */}
            <div className="w-layout-vflex flex-block-6">
              <div className="flex withheart dnt">
                {isId ? (
                  <p>
                    Kami sangat berterima kasih dan menghargai
                    <br />
                    bantuan serta dukungan yang diberikan.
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

              <div className="_w-line ivs" />

              <p className="paragraph-7">
                Bank transfer
                <br />
                <br />
                ACC Name : YAYASAN PURI ANAK SEMESTA
                <br />
                Bank Name : PT. BANK RAKYAT INDONESIA (BRI)
                <br />
                Branch : Gianyar, Bali, Indonesia
                <br />
                ACC Number: <code>{BANK_ACCOUNT}</code>
                <button
                  type="button"
                  className="ak-copy-btn"
                  onClick={() => void handleCopy('bank', BANK_ACCOUNT)}
                >
                  {copyLabel}
                </button>
                <span className="ak-copy-result" role="status">
                  {copyResult?.key === 'bank' && copyMessage}
                </span>
                <br />
                SWIFT CODE: BRINIDJA
              </p>

              <div className="_w-line ivs" />

              <p className="paragraph-7">
                Crypto
                <br />
                <br />
                <code>{USDT_ADDRESS}</code> usdt (trc20)
                <button
                  type="button"
                  className="ak-copy-btn"
                  onClick={() => void handleCopy('crypto', USDT_ADDRESS)}
                >
                  {copyLabel}
                </button>
                <span className="ak-copy-result" role="status">
                  {copyResult?.key === 'crypto' && copyMessage}
                </span>
              </p>

              <div className="_w-line ivs" />

              <div className="paragraph-7 flx">
                <p>
                  QR transfer
                  <br />
                  <br />
                  YAYASAN PURI ANAK SEMESTA
                  <br />
                  NMID : ID2023302599469
                  <br />
                  A01
                </p>
                <div className="qr" role="img" aria-label="QRIS code for Yayasan Puri Anak Semesta" />
              </div>

              {!isId && (
                <>
                  <div className="_w-line ivs" />
                  <div className="paragraph-7 flx">
                    <p className="center adress">
                      Adress
                      <br />
                      Jl. Setra Led, Gg. Krishna Loka No 7, Banjar Pande, Tulikup Gianyar, Bali
                      <br />
                      Registered Foundation
                      <br />
                      Nomor: AHU-AH.01.06.-0039439
                      <br />
                      Perihal: Penerimaan Perubahan
                      <br />
                      Data
                      <br />
                      YAYASAN PURI ANAK SEMESTA
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};
