import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Brain, ChevronRight, Mail, TrendingUp, Users } from "lucide-react";
import { ConversionBlock } from "@/components/conversion-block";
import { CurriculumSection } from "@/components/curriculum-section";
import { VslPlayer } from "@/components/vsl-player";
import { landingConfig as config } from "@/lib/landing-config";
import { checkoutWithCampaign, emitLandingEvent } from "@/lib/landing";
import { trackPixelOnce } from "@/lib/meta-pixel";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Inteligência Comportamental | Mental Fullness Academy" },
      {
        name: "description",
        content:
          "a ciência por trás das Vendas Online. Conheça o treinamento Inteligência Comportamental da Mental Fullness Academy.",
      },
      { property: "og:title", content: "Inteligência Comportamental | Mental Fullness Academy" },
      {
        property: "og:description",
        content: "a ciência por trás das Vendas Online. Conheça o treinamento da Mental Fullness Academy.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(config.bannerUrl?.startsWith("https://")
        ? [
            { property: "og:image", content: config.bannerUrl },
            { name: "twitter:image", content: config.bannerUrl },
          ]
        : []),
    ],
  }),
  component: Index,
});

function Index() {
  const [checkout, setCheckout] = useState(() => checkoutWithCampaign(config.checkoutUrl, ""));

  useEffect(() => {
    setCheckout(checkoutWithCampaign(config.checkoutUrl, window.location.search));
    emitLandingEvent("page_view", config.tracking.enabled);
    trackPixelOnce(config.tracking.metaPixelId, "ViewContent", "/", { content_name: "Método IC" });
  }, []);

  const handleCheckoutClick = (placement: "vsl" | "curriculum") => {
    emitLandingEvent("checkout_click", config.tracking.enabled, { placement });
  };

  return (
    <main className="sales-page">
      <section className="hero-band">
        {config.bannerUrl && (
          <div className="banner-stage">
            <div className="banner-container">
              <img
                className="course-banner"
                src={config.bannerUrl}
                alt="Banner oficial do treinamento Inteligência Comportamental"
                width="1024"
                height="341"
                fetchPriority="high"
              />
            </div>
            <div className="banner-transition" aria-hidden="true" />
          </div>
        )}
        <div className="page-container">
          <div className="course-heading">
            <div className="course-identity">
              <h1>
                Método IC,{" "}
                <span className="course-title-line">Inteligência Comportamental</span>
              </h1>
              <p className="course-subtitle">a ciência por trás das Vendas Online</p>
            </div>
            <span className="section-accent-line" aria-hidden="true" />
            <p className="course-sensitization">
              Ganhar dinheiro pela internet, trabalhar de casa e conquistar independência financeira.{" "}
              <strong className="course-sensitization-emphasis">Não abandone esse sonho antes de saber o que ninguém te conta.</strong>{" "}
              Clique no vídeo abaixo e descubra.
            </p>
          </div>
          <div className="vsl-section">
            <VslPlayer
              url={config.youtubeUrl}
              thumbnail={config.videoThumbnailUrl}
              hasEmbeddedPlayIcon={config.videoThumbnailHasPlayIcon}
              onStart={() => emitLandingEvent("video_start", config.tracking.enabled)}
            />
          </div>
          <ConversionBlock
            checkout={checkout}
            priceBRL={config.priceBRL}
            compareAtPriceBRL={config.compareAtPriceBRL}
            limitedSpotsCount={config.limitedSpotsCount}
            showTrust
            placement="vsl"
            onCheckoutClick={handleCheckoutClick}
          />
        </div>
      </section>

      <section className="curriculum-band" aria-labelledby="curriculum-heading">
        <div className="page-container">
          <section className="differential-section" aria-labelledby="differential-heading">
            <div className="differential-flow" aria-hidden="true">
              <span className="differential-icon differential-icon--brain"><Brain size={20} strokeWidth={1.6} /></span>
              <ChevronRight size={14} strokeWidth={1.6} className="differential-arrow" />
              <span className="differential-icon differential-icon--people"><Users size={20} strokeWidth={1.6} /></span>
              <ChevronRight size={14} strokeWidth={1.6} className="differential-arrow" />
              <span className="differential-icon differential-icon--growth"><TrendingUp size={20} strokeWidth={1.6} /></span>
            </div>
            <h2 id="differential-heading">
              Entender quem compra é o primeiro passo para <span className="differential-accent">vender</span>.
            </h2>
            <span className="section-accent-line" aria-hidden="true" />
            <p>Antes de decidir o que vender, descubra o que as pessoas realmente querem comprar.</p>
          </section>
          <CurriculumSection />
          <ConversionBlock
            checkout={checkout}
            priceBRL={config.priceBRL}
            compareAtPriceBRL={config.compareAtPriceBRL}
            limitedSpotsCount={config.limitedSpotsCount}
            ctaLabel="Quero começar"
            placement="curriculum"
            onCheckoutClick={handleCheckoutClick}
          />
        </div>
      </section>

      <section className="guarantee-section" aria-labelledby="guarantee-heading">
        <div className="page-container">
          <div className="guarantee-card">
            <div className="guarantee-seal" aria-hidden="true">
              <span className="guarantee-seal-top">GARANTIA</span>
              <span className="guarantee-seal-number">7</span>
              <span className="guarantee-seal-bottom">DIAS</span>
            </div>
            <div className="guarantee-copy">
              <h2 id="guarantee-heading" className="sr-only">
                Garantia de <span className="guarantee-accent">7 dias</span>
              </h2>
              <p>
                Assista o conteúdo e aplique no seu negócio. Se em até 7 dias você achar que não valeu, peça o reembolso
                e receba 100% do valor. Não precisa explicar o motivo.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="support-section" aria-labelledby="support-heading">
        <div className="page-container">
          <h2 id="support-heading">Ficou com alguma dúvida?</h2>
          {config.supportEmail ? (
            <a className="support-contact" href={`mailto:${config.supportEmail}`}>
              <Mail size={14} strokeWidth={1.75} aria-hidden="true" /> Fale conosco por e-mail
            </a>
          ) : (
            <span className="support-contact" aria-disabled="true">
              <Mail size={14} strokeWidth={1.75} aria-hidden="true" /> Fale conosco por e-mail
            </span>
          )}
        </div>
      </section>

      <footer className="institutional-footer">
        <div className="page-container">
          {config.logoUrl && (
            <div className="institutional-logo-frame">
              <img className="institutional-logo" src={config.logoUrl} alt="Mental Fullness" loading="lazy" />
            </div>
          )}
          <div className="institutional-identity">
            <p className="institutional-name">Mental Fullness Academy</p>
            <p className="institutional-byline">uma iniciativa Mental Fullness</p>
          </div>
          <div className="legal-links">
            {config.privacyUrl ? (
              <a href={config.privacyUrl}>Política de privacidade</a>
            ) : (
              <span aria-disabled="true">Política de privacidade</span>
            )}
            <span aria-hidden="true">·</span>
            {config.termsUrl ? (
              <a href={config.termsUrl}>Termos de uso</a>
            ) : (
              <span aria-disabled="true">Termos de uso</span>
            )}
          </div>
        </div>
      </footer>
    </main>
  );
}
