import { ArrowRight, ShieldCheck, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/landing";

interface ConversionBlockProps {
  checkout: string | null;
  priceBRL: number;
  compareAtPriceBRL: number;
  limitedSpotsCount: number;
  showTrust?: boolean;
  ctaLabel?: string;
  placement: "vsl" | "curriculum";
  onCheckoutClick: (placement: "vsl" | "curriculum") => void;
}

/**
 * Reusable commercial conversion block enforcing the exact visual hierarchy:
 * compare-at price, launch price emphasis, 100-spots note, capsule CTA, and
 * optional trust lines on the primary placement.
 */
export function ConversionBlock({
  checkout,
  priceBRL,
  compareAtPriceBRL,
  limitedSpotsCount,
  showTrust = false,
  ctaLabel = "Quero participar",
  placement,
  onCheckoutClick,
}: ConversionBlockProps) {
  const label = (
    <>
      <span>{ctaLabel}</span>
      <ArrowRight className="cta-arrow" size={18} strokeWidth={1.85} aria-hidden="true" />
    </>
  );

  return (
    <div className={showTrust ? "purchase-section" : "purchase-section purchase-section--secondary"}>
      <div className="offer-pricing">
        <p className="price-compare">
          De <del className="price-compare-value">{formatPrice(compareAtPriceBRL)}</del>
        </p>
        <div className="price-launch-group">
          <p className="price-launch-label">Lançamento</p>
          <p className="price-launch-value">{formatPrice(priceBRL)}</p>
        </div>
        <p className="price-scarcity">
          <Users size={14} strokeWidth={1.75} className="price-scarcity-icon" aria-hidden="true" />
          <span>Limitado a {limitedSpotsCount} vagas</span>
        </p>
      </div>

      {checkout ? (
        <Button variant="purchase" size="purchase" asChild>
          <a href={checkout} onClick={() => onCheckoutClick(placement)}>
            {label}
          </a>
        </Button>
      ) : (
        <Button variant="purchase" size="purchase" disabled>
          {label}
        </Button>
      )}

      {showTrust && (
        <div className="trust-block">
          <p className="purchase-trust">
            <ShieldCheck size={14} strokeWidth={1.75} aria-hidden="true" /> Compra segura · Acesso imediato
          </p>
          <p className="payment-provider">Pagamento pela Hotmart</p>
        </div>
      )}
    </div>
  );
}
