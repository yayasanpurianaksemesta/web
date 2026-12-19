import React, { useRef, useState } from 'react';
import { Layout } from '../components/Layout';
import { ArrowLeftIcon, ArrowRightIcon } from '../components/Icons';
import { FOUNDATION_EMAIL } from '../links';

export const RuSponsorshipPage: React.FC = () => {
  const yellowCarouselRef = useRef<HTMLDivElement | null>(null);
  const darkCarouselRef = useRef<HTMLDivElement | null>(null);

  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const scrollCarousel = (ref: React.RefObject<HTMLDivElement | null>, direction: -1 | 1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: direction * 380, behavior: 'smooth' });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    try {
      const res = await fetch('/api/sponsorship', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, contact, email, consent }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setStatus('error');
        setErrorMessage(
          data.error ?? 'Кажется, что-то пошло не так. Пожалуйста, заполните форму еще раз.',
        );
        return;
      }
      setStatus('success');
      setName('');
      setContact('');
      setEmail('');
      setConsent(false);
    } catch {
      setStatus('error');
      setErrorMessage('Кажется, что-то пошло не так. Пожалуйста, заполните форму еще раз.');
    }
  };

  return (
    <Layout lang="ru" hideNavbar footerLanding>
      {/* Hero Banner */}
      <section>
        <div className="_1ban">
          <div className="w-layout-blockcontainer lnfdont1 _100 w-container">
            <div className="div-block-30">
              <div className="div-block-18">
                <div className="text-block-8">Благотворительный фонд</div>
                <h1 className="paragraph-8" style={{ margin: 0 }}>
                  Anak Kita Foundation
                </h1>
                <div className="text-block-9">
                  Фонд помощи детям всех возрастов и <br />
                  беременным одиноким женщинам в отчаянном положении.
                </div>
              </div>
              <a href="#GO" className="button _1pg w-button">
                Стать партнером фонда
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Intangible assets intro */}
      <section>
        <div className="w-layout-blockcontainer lnfdont1-copy w-container">
          <div className="div-block-19">
            <div className="div-block-20">
              <div className="div-block-21" role="img" aria-label="Children in Indonesia" />
              <p className="paragraph-9">
                Инвестируя в НЕматериальные активы,
                <br />
                мы заботимся, защищаем и оберегаем тех, кто в этом нуждается, воспринимая это не
                как благотворительность, а как норму и единственный здоровый вектор развития.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Context Dark Band */}
      <section className="dark">
        <div className="w-layout-blockcontainer lnfdont1-copy w-container">
          <div className="div-block-19">
            <div className="div-block-20-copy">
              <p className="paragraph-10">
                Фонд Anak Kita зарегистрирован и работает в Индонезии, стране,{' '}
                <span>
                  <em className="italic-text">
                    где отказ от новорожденного ребенка имеет масштаб гуманитарной катастрофы.
                  </em>
                  <br />
                </span>
                <br />
                Зачастую в Индонезии находят живых или мертвых младенцев, выброшенных на произвол
                судьбы в реку, сточную канаву или мусорную свалку.
              </p>
              <div className="div-block-21-copy-copy" role="img" aria-label="Child care in Indonesia" />
            </div>
          </div>
        </div>
      </section>

      {/* Scale of catastrophe + Mission + Focus areas */}
      <section>
        <div className="w-layout-blockcontainer lnfdont1-copy w-container">
          <div className="div-block-19 uni">
            <div className="div-block-22">
              <h2 className="heading-6">Масштаб катастрофы</h2>
              <p className="paragraph-11">
                Согласно независимым исследованиям международной организации UNICEFF в Индонезии
                насчитывается более 4,4 миллионов детей-сирот.
              </p>
            </div>
          </div>

          <div className="w-layout-hflex flex-block-7">
            <h2 className="heading-7">
              <span className="text-span">Миссия </span>фонда
            </h2>
            <div className="div-block-23" />
          </div>

          <div className="div-block-19">
            <div className="div-block-20">
              <div className="div-block-21-copy" role="img" aria-label="Supporting single expecting mothers" />
              <p className="paragraph-12">
                Cокращение социального сиротства за счет оказания помощи одиноким беременным
                женщинам в отчаянном положении.
              </p>
            </div>
          </div>

          <div className="w-layout-hflex flex-block-7">
            <h2 className="heading-7">
              <span className="text-span">
                Направления
                <br />
              </span>
              работы фонда
            </h2>
            <div className="div-block-23" />
          </div>

          <div className="div-block-19">
            <div className="div-block-24">
              <div className="div-block-25">
                <div>
                  <strong className="bold-text">
                    Cистема поддержки одиноких беременных матерей
                  </strong>
                </div>
                <div className="div-block-23-copy" />
                <div className="text-block-13">
                  Строительство приюта, горячая линия, психологическая помощь и трудоустройство.
                </div>
                <div className="text-block-10">01</div>
              </div>

              <div className="div-block-25">
                <div>
                  <strong className="bold-text">
                    Построение института адопции и патронажных семей
                  </strong>
                </div>
                <div className="div-block-23-copy" />
                <div>
                  Строительство дома малютки, как центра временного пребывания ребенка на пути к
                  новой семье.
                </div>
                <div className="text-block-10">02</div>
              </div>

              <div className="div-block-25">
                <div>
                  <strong className="bold-text">Просвещение и образование</strong>
                </div>
                <div className="div-block-23-copy" />
                <div>Формирование образовательных программ в рамках школьного образования.</div>
                <div className="text-block-10">03</div>
              </div>

              <div className="div-block-25">
                <div>
                  <strong className="bold-text">Программа «Big Umbrella»</strong>
                </div>
                <div className="div-block-23-copy" />
                <div>
                  Патронаж сиротских учреждений с целью улучшения питания и бытовых условий.
                </div>
                <div className="text-block-10">04</div>
              </div>

              <div className="div-block-25">
                <div>
                  <strong className="bold-text">
                    Система грантов на высшее или специальное образование
                  </strong>
                </div>
                <div className="div-block-23-copy" />
                <div>
                  Система поддержки выпускников сиротских учреждений в получении высшего образования
                  и формирования профессионального опыта.
                </div>
                <div className="text-block-10">05</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partnership Banner */}
      <section>
        <div className="hwarper">
          <div className="div-block-26-copy" aria-hidden="true" />
          <div className="div-block-26" aria-hidden="true" />
          <div className="w-layout-blockcontainer lnfdont1 w-container">
            <div className="div-block-31">
              <div className="text-block-11">Партнерство с фондом ANAK KITA</div>
              <div className="text-block-11 sm mnly">
                Партнерство <br />с фондом ANAK KITA
              </div>
              <p className="paragraph-13">
                Где ресурс и интересы Бизнеса встречаются с фокусной работой Фонда для решения
                больших задач гуманитарной значимости.
              </p>
              <a href="#GO" className="button-copy w-button">
                Стать партнером фонда
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Carousels & Partnership Form */}
      <section>
        <div className="w-layout-blockcontainer lnfdont1-copy w-container">
          {/* Carousel 1: Invest in Intangible Assets */}
          <div className="w-layout-hflex flex-block-7">
            <h2 className="heading-7">
              <span className="text-span">
                Инвестируй в<br />
              </span>
              НЕматериальные Активы
            </h2>
            <div className="div-block-23" />
          </div>

          <div className="w-layout-vflex flex-block-8">
            <button
              type="button"
              className="swiper-button-prev ak-carousel-btn"
              aria-label="Предыдущий слайд"
              onClick={() => scrollCarousel(yellowCarouselRef, -1)}
            >
              <div className="html-embed-9 w-embed">
                <ArrowLeftIcon color="black" />
              </div>
            </button>
            <button
              type="button"
              className="swiper-button-next ak-carousel-btn"
              aria-label="Следующий слайд"
              onClick={() => scrollCarousel(yellowCarouselRef, 1)}
            >
              <div className="html-embed-10 w-embed">
                <ArrowRightIcon color="black" />
              </div>
            </button>
          </div>

          <div className="swiper-yellow">
            <div ref={yellowCarouselRef} className="swiper-wrapper ak-carousel-viewport">
              <div className="swiper-slide ak-carousel-slide">
                <div className="div-block-27">
                  <div className="text-block-10-copy">01</div>
                  <div className="text-block-14">
                    <strong>
                      Повышай
                      <br />
                      инвестиционную привлекательность
                    </strong>
                  </div>
                  <div className="lines" />
                  <p>
                    <a
                      href="https://assets.ey.com/content/dam/ey-sites/ey-com/en_gl/topics/assurance/assurance-pdfs/ey-institutional-investor-survey.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bl"
                    >
                      86% опрошенных инвесторов заявили
                    </a>
                    , что компания с сильной программой ESG и ее результатами оказывают значительное
                    и прямое влияние на рекомендации аналитиков.
                  </p>
                </div>
              </div>

              <div className="swiper-slide ak-carousel-slide">
                <div className="div-block-27">
                  <div className="text-block-10-copy">02</div>
                  <div className="text-block-14">
                    <strong>
                      Укрепляй
                      <br />
                      корпоративную культуру
                    </strong>
                  </div>
                  <div className="lines" />
                  <p>
                    Системное участие компании в значимых социальных проектах дает новый уровень
                    СМЫСЛОВ.{' '}
                    <span className="text-span-3">83% сотрудников будут более лояльны</span> к
                    компании, которая помогает им вносить вклад в решение социальных проблем.
                  </p>
                </div>
              </div>

              <div className="swiper-slide ak-carousel-slide">
                <div className="div-block-27">
                  <div className="text-block-10-copy">03</div>
                  <div className="text-block-14">
                    <strong>
                      Развивай
                      <br />
                      бизнес через команду
                    </strong>
                  </div>
                  <div className="lines" />
                  <p>
                    <span className="text-span-4">90% сотрудников,</span> работающих в компаниях с
                    сильными целями, говорят, что они более вдохновлены, мотивированы и лояльны.
                    Участие бизнеса в социально значимых проектов неизбежно ведет к повышению
                    вовлеченности, сокращению текучести, повышению индексов KPI.
                  </p>
                </div>
              </div>

              <div className="swiper-slide ak-carousel-slide">
                <div className="div-block-27">
                  <div className="text-block-10-copy">04</div>
                  <div className="text-block-14">
                    <strong>
                      Управляй
                      <br />
                      рисками уверенно
                    </strong>
                  </div>
                  <div className="lines" />
                  <p>
                    Участие компании в устойчивом развитии территории укрепляет лояльность партнеров
                    и клиентов на долгой дистанции и повышает кредит доверия банков и
                    государственных структур.
                  </p>
                </div>
              </div>

              <div className="swiper-slide ak-carousel-slide">
                <div className="div-block-27">
                  <div className="text-block-10-copy">05</div>
                  <div className="text-block-14">
                    <strong>
                      Укрепляй
                      <br />
                      позиции на рынке
                    </strong>
                  </div>
                  <div className="lines" />
                  <p>
                    Социально ориентированный маркетинг не имеет альтернатив в своей эффективности.{' '}
                    <a
                      href="https://www.sostav.ru/publication/blagotvoritelnost-pomogaet-biznesu-issledovanie-nielsen-39884.html"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bl"
                    >
                      50% респондентов призналась
                    </a>
                    , что для них социальная ответственность компании и отчисления на
                    благотворительность являются важным критерием при принятии решения о покупке.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Carousel 2: Results 2023-24 */}
          <div className="w-layout-hflex flex-block-7">
            <h2 className="heading-7">
              <span className="text-span">Результаты</span> работы фонда
              <br />
              за 2023-24 год
            </h2>
            <div className="div-block-23" />
          </div>

          <div className="w-layout-vflex flex-block-8">
            <button
              type="button"
              className="swiper-button-prev1 ak-carousel-btn"
              aria-label="Предыдущий результат"
              onClick={() => scrollCarousel(darkCarouselRef, -1)}
            >
              <div className="html-embed-9 w-embed">
                <ArrowLeftIcon />
              </div>
            </button>
            <button
              type="button"
              className="swiper-button-next1 ak-carousel-btn"
              aria-label="Следующий результат"
              onClick={() => scrollCarousel(darkCarouselRef, 1)}
            >
              <div className="html-embed-11 w-embed">
                <ArrowRightIcon />
              </div>
            </button>
          </div>

          <div className="swiper-dark">
            <div ref={darkCarouselRef} className="swiper-wrapper ak-carousel-viewport">
              <div className="swiper-slide ak-carousel-slide">
                <div className="dark-sl">
                  <div className="div-block-28">
                    <div className="w-layout-vflex flex-block-9">
                      <div className="num">01</div>
                      <div className="lines-d" />
                    </div>
                    <div>
                      <strong className="bold-text-2">Строительство приюта</strong>
                    </div>
                    <p>
                      <span>Для беременных матерей в отчаянном положении</span>
                    </p>
                  </div>
                  <div className="div-block-29" role="img" aria-label="Shelter construction" />
                </div>
              </div>

              <div className="swiper-slide ak-carousel-slide">
                <div className="dark-sl">
                  <div className="div-block-28">
                    <div className="w-layout-vflex flex-block-9">
                      <div className="num">02</div>
                      <div className="lines-d" />
                    </div>
                    <div>
                      <strong className="bold-text-2">
                        Детский дом
                        <br />
                        Sanatana Dharma
                      </strong>
                    </div>
                    <ul>
                      <li className="list-item">Капитальный ремонт</li>
                      <li className="list-item">Системное обеспечение адекватного питания</li>
                      <li className="list-item">Поддержка внешкольного образования</li>
                    </ul>
                  </div>
                  <div className="div-block-29 _01" role="img" aria-label="Sanatana Dharma orphanage" />
                </div>
              </div>

              <div className="swiper-slide ak-carousel-slide">
                <div className="dark-sl">
                  <div className="div-block-28">
                    <div className="w-layout-vflex flex-block-9">
                      <div className="num">03</div>
                      <div className="lines-d" />
                    </div>
                    <div>
                      <strong className="bold-text-2">
                        Приют для детей
                        <br />
                        Al Manarul Mabrur
                      </strong>
                    </div>
                    <ul>
                      <li className="list-item">
                        Построенное и оборудованное детское уличное пространство
                      </li>
                      <li className="list-item">Ремонт детских спален</li>
                      <li className="list-item">Обеспечение нянями младших групп</li>
                    </ul>
                  </div>
                  <div className="div-block-29 _03" role="img" aria-label="Al Manarul Mabrur shelter" />
                </div>
              </div>

              <div className="swiper-slide ak-carousel-slide">
                <div className="dark-sl">
                  <div className="div-block-28">
                    <div className="w-layout-vflex flex-block-9">
                      <div className="num">04</div>
                      <div className="lines-d" />
                    </div>
                    <div>
                      <strong className="bold-text-2">
                        Приют для детей
                        <br />
                        Bali Babyhome
                      </strong>
                    </div>
                    <ul>
                      <li className="list-item">Капитальный ремонт</li>
                      <li className="list-item">Оснащение учреждения всем необходимым</li>
                    </ul>
                  </div>
                  <div className="div-block-29 _04" role="img" aria-label="Bali Babyhome shelter" />
                </div>
              </div>

              <div className="swiper-slide ak-carousel-slide">
                <div className="dark-sl">
                  <div className="div-block-28">
                    <div className="w-layout-vflex flex-block-9">
                      <div className="num">05</div>
                      <div className="lines-d" />
                    </div>
                    <div>
                      <strong className="bold-text-2">
                        Пять грантов
                        <br />
                        на высшее образование
                      </strong>
                    </div>
                    <ul>
                      <li className="list-item">3 программы очного отделения</li>
                      <li className="list-item">2 программы очно-заочного отделения</li>
                    </ul>
                  </div>
                  <div className="div-block-29 _05" role="img" aria-label="Higher education scholarships" />
                </div>
              </div>
            </div>
          </div>

          <div className="text-block-12">Инвестируя в НЕматериальные активы</div>
          <div className="div-block-32">
            <h2 className="heading-7">
              <span className="text-span">МЫ ИНВЕСТИРУЕМ В РАЗВИТИЕ ТЕРРИТОРИИ</span>
            </h2>
          </div>

          {/* Partner Form (wired to Hono POST /api/sponsorship) */}
          <div id="GO" className="div-block-19">
            <div className="div-block-22" />
            <div className="w-form">
              {status === 'success' ? (
                <div className="w-form-done" role="status">
                  <div>
                    Благодарим за проявленный интерес.
                    <br />
                    Мы свяжемся с вами в ближайшее время.
                  </div>
                </div>
              ) : (
                <form id="email-form" name="email-form" className="form" onSubmit={handleSubmit}>
                  <label htmlFor="name">Имя и Фамилия:</label>
                  <input
                    className="text-field w-input"
                    maxLength={256}
                    name="name"
                    id="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />

                  <label htmlFor="TG">WA/ Telegram:</label>
                  <input
                    className="text-field-2 w-input"
                    maxLength={256}
                    name="TG"
                    id="TG"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                  />

                  <label htmlFor="email-2">E-mail:</label>
                  <input
                    className="text-field-3 w-input"
                    maxLength={256}
                    name="email-2"
                    id="email-2"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />

                  <label className="w-checkbox checkbox-field">
                    <input
                      type="checkbox"
                      name="checkbox-2"
                      id="checkbox-2"
                      className="w-checkbox-input checkbox"
                      required
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                    />
                    <span className="checkbox-label w-form-label">
                      Я согласен на передачу моих контактных данных фонду для ответа на заявку.
                    </span>
                  </label>

                  <a href={`mailto:${FOUNDATION_EMAIL}`} className="link spase">
                    Написать в фонд
                  </a>

                  <button
                    type="submit"
                    className="button w-button"
                    disabled={status === 'submitting'}
                  >
                    {status === 'submitting' ? 'Отправка...' : 'Стать партнером фонда'}
                  </button>

                  {status === 'error' && (
                    <div className="w-form-fail" role="alert">
                      <div>{errorMessage}</div>
                    </div>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};
