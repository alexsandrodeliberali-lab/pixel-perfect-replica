import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ConversionBlock } from "@/components/conversion-block";
import { landingConfig } from "@/lib/landing-config";
import { formatPrice } from "@/lib/landing";

const normalize = (value: string) => value.replace(/\s/g, " ");
const withText = (expected: string) => (content: string) => normalize(content) === expected;

describe("Bloco de compra", () => {
  it("mostra o CTA literal aprovado com o preço de lançamento informado", () => {
    render(
      <ConversionBlock
        checkout="https://pay.hotmart.com/T108646514R?checkoutMode=10"
        priceBRL={landingConfig.priceBRL}
        compareAtPriceBRL={landingConfig.compareAtPriceBRL}
        limitedSpotsCount={landingConfig.limitedSpotsCount}
        showTrust
        placement="vsl"
        onCheckoutClick={() => {}}
      />,
    );

    expect(screen.getByText("Quero participar")).toBeTruthy();
    expect(screen.getByText("Lançamento")).toBeTruthy();
    expect(screen.getByText(withText(normalize(formatPrice(39.9))))).toBeTruthy();
  });

  it("exibe o preço de comparação e o limite de vagas informado", () => {
    render(
      <ConversionBlock
        checkout="https://pay.hotmart.com/T108646514R?checkoutMode=10"
        priceBRL={landingConfig.priceBRL}
        compareAtPriceBRL={landingConfig.compareAtPriceBRL}
        limitedSpotsCount={landingConfig.limitedSpotsCount}
        placement="curriculum"
        onCheckoutClick={() => {}}
      />,
    );

    expect(screen.getByText(withText(normalize(formatPrice(149.39))))).toBeTruthy();
    expect(screen.getByText("Limitado a 100 vagas")).toBeTruthy();
  });

  it("aponta o botão para o checkout oficial configurado", () => {
    render(
      <ConversionBlock
        checkout={landingConfig.checkoutUrl}
        priceBRL={landingConfig.priceBRL}
        compareAtPriceBRL={landingConfig.compareAtPriceBRL}
        limitedSpotsCount={landingConfig.limitedSpotsCount}
        placement="curriculum"
        onCheckoutClick={() => {}}
      />,
    );

    const link = screen.getByRole("link", { name: /Quero participar/i });
    expect(link.getAttribute("href")).toBe("https://pay.hotmart.com/T108646514R?checkoutMode=10");
  });

  it("usa o texto Quero começar no segundo bloco de compra", () => {
    render(
      <ConversionBlock
        checkout={landingConfig.checkoutUrl}
        priceBRL={landingConfig.priceBRL}
        compareAtPriceBRL={landingConfig.compareAtPriceBRL}
        limitedSpotsCount={landingConfig.limitedSpotsCount}
        ctaLabel="Quero começar"
        placement="curriculum"
        onCheckoutClick={() => {}}
      />,
    );

    expect(screen.getByRole("link", { name: /Quero começar/i })).toBeTruthy();
    expect(screen.queryByText("Quero participar")).toBeNull();
  });
});
