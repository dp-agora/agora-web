import type { ImgHTMLAttributes } from "react";
import { CommercialArbitrationInfographic } from "@/components/insights/CommercialArbitrationInfographic";
import { OfacApril2026Infographic } from "@/components/insights/OfacApril2026Infographic";
import { VenezuelaEnvironmentalRegulationInfographicEmbed } from "@/components/insights/VenezuelaEnvironmentalRegulationInfographicEmbed";
import { LocotaInfographicEmbed } from "@/components/insights/LocotaInfographicEmbed";
import { LocotaVsLestaComparativeChartEmbed } from "@/components/insights/LocotaVsLestaComparativeChartEmbed";
import { VenezuelaSecuritiesFinancingFourMechanismsEmbed } from "@/components/insights/VenezuelaSecuritiesFinancingFourMechanismsEmbed";
import { VenezuelaSpecialTaxpayersSpeEmbed } from "@/components/insights/VenezuelaSpecialTaxpayersSpeEmbed";
import { AppriVenezuelaColombiaInfographicEmbed } from "@/components/insights/AppriVenezuelaColombiaInfographicEmbed";
import { OfacGl58DebtRestructuringInfographic } from "@/components/insights/OfacGl58DebtRestructuringInfographic";
import { VenezuelaEiasReactivationInfographicEmbed } from "@/components/insights/VenezuelaEiasReactivationInfographicEmbed";
import { VenezuelaIcsidBitUnitedStatesEmbed } from "@/components/insights/VenezuelaIcsidBitUnitedStatesEmbed";
import { ElectronicSignaturesVenezuelaEmbed } from "@/components/insights/ElectronicSignaturesVenezuelaEmbed";
import { OfacJune2026GlsInfographicEmbed } from "@/components/insights/OfacJune2026GlsInfographicEmbed";
import { SeniatFiscalizacionInfographicEmbed } from "@/components/insights/SeniatFiscalizacionInfographicEmbed";
import { AotVenezuela2026InfographicEmbed } from "@/components/insights/AotVenezuela2026InfographicEmbed";
import { VenezuelaEnvironmentalConsultantsInfographicEmbed } from "@/components/insights/VenezuelaEnvironmentalConsultantsInfographicEmbed";
import { VenezuelaDecree5364InfographicEmbed } from "@/components/insights/VenezuelaDecree5364InfographicEmbed";
import { VenezuelaHazardousWasteInfographicEmbed } from "@/components/insights/VenezuelaHazardousWasteInfographicEmbed";
import { OfacAugust2026GlsInfographicEmbed } from "@/components/insights/OfacAugust2026GlsInfographicEmbed";
import { VenezuelaSpecialContributionsInfographicEmbed } from "@/components/insights/VenezuelaSpecialContributionsInfographicEmbed";
import { LegalPersonalityExplainedInfographicEmbed } from "@/components/insights/LegalPersonalityExplainedInfographicEmbed";
import { VenezuelaPreexistingEnvironmentalLiabilitiesInfographicEmbed } from "@/components/insights/VenezuelaPreexistingEnvironmentalLiabilitiesInfographicEmbed";
import { OfacSeptember2026CoalMiningInfographicEmbed } from "@/components/insights/OfacSeptember2026CoalMiningInfographicEmbed";
import { OfacGl52cPdvsaCitgoInfographicEmbed } from "@/components/insights/OfacGl52cPdvsaCitgoInfographicEmbed";
import { VenezuelaResidentialLeaseLawInfographicEmbed } from "@/components/insights/VenezuelaResidentialLeaseLawInfographicEmbed";
import { VenezuelaInvoicingRegimeInfographicEmbed } from "@/components/insights/VenezuelaInvoicingRegimeInfographicEmbed";
import { VenezuelaSpecialTaxpayersNewThresholdsInfographicEmbed } from "@/components/insights/VenezuelaSpecialTaxpayersNewThresholdsInfographicEmbed";
import { OfacVenezuelaOctober2026InfographicEmbed } from "@/components/insights/OfacVenezuelaOctober2026InfographicEmbed";
import { VenezuelaExportSimplificationInfographicEmbed } from "@/components/insights/VenezuelaExportSimplificationInfographicEmbed";
import { VenezuelaCooperativesExonerationInfographicEmbed } from "@/components/insights/VenezuelaCooperativesExonerationInfographicEmbed";
import { VenezuelaOffPlanHousingInfographicEmbed } from "@/components/insights/VenezuelaOffPlanHousingInfographicEmbed";
import { VenezuelaElectricityLawReformInfographicEmbed } from "@/components/insights/VenezuelaElectricityLawReformInfographicEmbed";

/** Markdown still references these paths as sentinels for embedded React graphics. */
const COMMERCIAL_ARBITRATION_INFOGRAPHIC =
    "/images/insights/commercial-arbitration-venezuela-infographic.png";
const OFAC_APRIL_2026_INFOGRAPHIC =
    "/images/insights/ofac-april-2026-infographic.png";
const VENEZUELA_ENVIRONMENTAL_REGULATION_INFOGRAPHIC_2026 =
    "/images/insights/venezuela-environmental-regulation-infographic-2026.html";
const LOCOTA_INFOGRAPHIC_2026 =
    "/images/insights/locota-infographic-2026.html";
const LOCOTA_VS_LESTA_COMPARATIVE_2026 =
    "/images/insights/locota-vs-lesta-comparative-2026.html";
const VENEZUELA_SECURITIES_FINANCING_FOUR_MECHANISMS_2026 =
    "/images/insights/venezuela-securities-financing-four-mechanisms-2026.html";
const VENEZUELA_SPECIAL_TAXPAYERS_SPE_2026 =
    "/images/insights/venezuela-special-taxpayers-spe-2026.html";
const APPRI_VENEZUELA_COLOMBIA_BIT_2026 =
    "/images/insights/appri-venezuela-colombia-bit-2026.html";
const OFAC_GL58_DEBT_RESTRUCTURING_ADVISORY_2026 =
    "/images/insights/ofac-gl58-debt-restructuring-advisory-2026.html";
const VENEZUELA_EIAS_REACTIVATION_2026 =
    "/images/insights/venezuela-eias-reactivation-2026.html";
const VENEZUELA_ICSID_BIT_UNITED_STATES_2026 =
    "/images/insights/venezuela-icsid-bit-united-states-2026.html";
const ELECTRONIC_SIGNATURES_VENEZUELA_2026 =
    "/images/insights/electronic-signatures-venezuela-digital-risk-2026.html";
const OFAC_JUNE_2026_GLS_INFOGRAPHIC =
    "/images/insights/ofac-june-2026-gls-infographic.html";
const SENIAT_FISCALIZACION_2026 =
    "/images/insights/seniat-fiscalizacion-2026.html";
const AOT_VENEZUELA_2026 = "/images/insights/aot-venezuela-2026.html";
const VENEZUELA_ENVIRONMENTAL_CONSULTANTS_2026 =
    "/images/insights/venezuela-environmental-consultants-2026.html";
const VENEZUELA_DECREE_5364_2026 = "/images/insights/venezuela-decree-5364-2026.html";
const VENEZUELA_HAZARDOUS_WASTE_2026 = "/images/insights/venezuela-hazardous-waste-2026.html";
const OFAC_AUGUST_2026_GLS_INFOGRAPHIC =
    "/images/insights/ofac-august-2026-gls-infographic.html";
const VENEZUELA_SPECIAL_CONTRIBUTIONS_2026 =
    "/images/insights/venezuela-special-contributions-2026.html";
const LEGAL_PERSONALITY_EXPLAINED = "/images/insights/legal-personality-explained.html";
const VENEZUELA_PREEXISTING_ENVIRONMENTAL_LIABILITIES_2026 =
    "/images/insights/venezuela-preexisting-environmental-liabilities-2026.html";
const OFAC_SEPTEMBER_2026_COAL_MINING_INFOGRAPHIC =
    "/images/insights/ofac-september-2026-coal-mining-infographic.html";
const OFAC_GL52C_PDVSA_CITGO_INFOGRAPHIC =
    "/images/insights/ofac-gl52c-pdvsa-citgo-september-2026.html";
const VENEZUELA_RESIDENTIAL_LEASE_LAW_2026 =
    "/images/insights/venezuela-residential-lease-law-2026.html";
const VENEZUELA_INVOICING_REGIME_2026 =
    "/images/insights/venezuela-invoicing-regime-fiscal-printer-2026.html";
const VENEZUELA_SPECIAL_TAXPAYERS_NEW_THRESHOLDS_2026 =
    "/images/insights/venezuela-special-taxpayers-new-thresholds-2026.html";
const OFAC_VENEZUELA_OCTOBER_2026_UPDATE =
    "/images/insights/ofac-venezuela-october-2026-update.html";
const VENEZUELA_EXPORT_SIMPLIFICATION_2026 =
    "/images/insights/venezuela-export-simplification-decree-5460-2026.html";
const VENEZUELA_COOPERATIVES_EXONERATION_2026 =
    "/images/insights/venezuela-cooperatives-income-tax-exoneration-decree-5442-2026.html";
const VENEZUELA_OFF_PLAN_HOUSING_2026 =
    "/images/insights/venezuela-off-plan-home-sales-housing-law-2026.html";
const VENEZUELA_ELECTRICITY_LAW_REFORM_2026 =
    "/images/insights/venezuela-electricity-law-reform-regulated-market-2026.html";

type Props = ImgHTMLAttributes<HTMLImageElement> & {
    node?: unknown;
    locale?: "en" | "es";
};

export function InsightMarkdownImage({
    src,
    alt,
    title,
    node: _node,
    locale = "en",
    ...rest
}: Props) {
    if (!src || typeof src !== "string") return null;

    if (src === COMMERCIAL_ARBITRATION_INFOGRAPHIC) {
        return (
            <CommercialArbitrationInfographic
                locale={locale}
                ariaLabel={alt ?? ""}
                title={title}
            />
        );
    }

    if (src === OFAC_APRIL_2026_INFOGRAPHIC) {
        return (
            <OfacApril2026Infographic
                locale={locale}
                ariaLabel={alt ?? ""}
                title={title}
            />
        );
    }

    if (src === VENEZUELA_ENVIRONMENTAL_REGULATION_INFOGRAPHIC_2026) {
        return (
            <VenezuelaEnvironmentalRegulationInfographicEmbed
                locale={locale}
                ariaLabel={alt ?? ""}
                title={title}
            />
        );
    }

    if (src === LOCOTA_INFOGRAPHIC_2026) {
        return (
            <LocotaInfographicEmbed
                locale={locale}
                ariaLabel={alt ?? ""}
                title={title}
            />
        );
    }

    if (src === LOCOTA_VS_LESTA_COMPARATIVE_2026) {
        return (
            <LocotaVsLestaComparativeChartEmbed
                locale={locale}
                ariaLabel={alt ?? ""}
                title={title}
            />
        );
    }

    if (src === VENEZUELA_SECURITIES_FINANCING_FOUR_MECHANISMS_2026) {
        return (
            <VenezuelaSecuritiesFinancingFourMechanismsEmbed
                locale={locale}
                ariaLabel={alt ?? ""}
                title={title}
            />
        );
    }

    if (src === VENEZUELA_SPECIAL_TAXPAYERS_SPE_2026) {
        return (
            <VenezuelaSpecialTaxpayersSpeEmbed
                locale={locale}
                ariaLabel={alt ?? ""}
                title={title}
            />
        );
    }

    if (src === APPRI_VENEZUELA_COLOMBIA_BIT_2026) {
        return (
            <AppriVenezuelaColombiaInfographicEmbed
                locale={locale}
                ariaLabel={alt ?? ""}
                title={title}
            />
        );
    }

    if (src === OFAC_GL58_DEBT_RESTRUCTURING_ADVISORY_2026) {
        return (
            <OfacGl58DebtRestructuringInfographic
                locale={locale}
                ariaLabel={alt ?? ""}
                title={title}
            />
        );
    }

    if (src === VENEZUELA_EIAS_REACTIVATION_2026) {
        return (
            <VenezuelaEiasReactivationInfographicEmbed
                locale={locale}
                ariaLabel={alt ?? ""}
                title={title}
            />
        );
    }

    if (src === VENEZUELA_ICSID_BIT_UNITED_STATES_2026) {
        return (
            <VenezuelaIcsidBitUnitedStatesEmbed
                locale={locale}
                ariaLabel={alt ?? ""}
                title={title}
            />
        );
    }

    if (src === ELECTRONIC_SIGNATURES_VENEZUELA_2026) {
        return (
            <ElectronicSignaturesVenezuelaEmbed
                locale={locale}
                ariaLabel={alt ?? ""}
                title={title}
            />
        );
    }

    if (src === OFAC_JUNE_2026_GLS_INFOGRAPHIC) {
        return (
            <OfacJune2026GlsInfographicEmbed
                locale={locale}
                ariaLabel={alt ?? ""}
                title={title}
            />
        );
    }

    if (src === OFAC_AUGUST_2026_GLS_INFOGRAPHIC) {
        return (
            <OfacAugust2026GlsInfographicEmbed
                locale={locale}
                ariaLabel={alt ?? ""}
                title={title}
            />
        );
    }

    if (src === SENIAT_FISCALIZACION_2026) {
        return (
            <SeniatFiscalizacionInfographicEmbed
                locale={locale}
                ariaLabel={alt ?? ""}
                title={title}
            />
        );
    }

    if (src === AOT_VENEZUELA_2026) {
        return (
            <AotVenezuela2026InfographicEmbed
                locale={locale}
                ariaLabel={alt ?? ""}
                title={title}
            />
        );
    }

    if (src === VENEZUELA_ENVIRONMENTAL_CONSULTANTS_2026) {
        return (
            <VenezuelaEnvironmentalConsultantsInfographicEmbed
                locale={locale}
                ariaLabel={alt ?? ""}
                title={title}
            />
        );
    }

    if (src === VENEZUELA_DECREE_5364_2026) {
        return (
            <VenezuelaDecree5364InfographicEmbed
                locale={locale}
                ariaLabel={alt ?? ""}
                title={title}
            />
        );
    }

    if (src === VENEZUELA_HAZARDOUS_WASTE_2026) {
        return (
            <VenezuelaHazardousWasteInfographicEmbed
                locale={locale}
                ariaLabel={alt ?? ""}
                title={title}
            />
        );
    }

    if (src === VENEZUELA_SPECIAL_CONTRIBUTIONS_2026) {
        return (
            <VenezuelaSpecialContributionsInfographicEmbed
                locale={locale}
                ariaLabel={alt ?? ""}
                title={title}
            />
        );
    }

    if (src === LEGAL_PERSONALITY_EXPLAINED) {
        return (
            <LegalPersonalityExplainedInfographicEmbed
                locale={locale}
                ariaLabel={alt ?? ""}
                title={title}
            />
        );
    }

    if (src === VENEZUELA_PREEXISTING_ENVIRONMENTAL_LIABILITIES_2026) {
        return (
            <VenezuelaPreexistingEnvironmentalLiabilitiesInfographicEmbed
                locale={locale}
                ariaLabel={alt ?? ""}
                title={title}
            />
        );
    }

    if (src === OFAC_SEPTEMBER_2026_COAL_MINING_INFOGRAPHIC) {
        return (
            <OfacSeptember2026CoalMiningInfographicEmbed
                locale={locale}
                ariaLabel={alt ?? ""}
                title={title}
            />
        );
    }

    if (src === OFAC_GL52C_PDVSA_CITGO_INFOGRAPHIC) {
        return (
            <OfacGl52cPdvsaCitgoInfographicEmbed
                locale={locale}
                ariaLabel={alt ?? ""}
                title={title}
            />
        );
    }

    if (src === VENEZUELA_RESIDENTIAL_LEASE_LAW_2026) {
        return (
            <VenezuelaResidentialLeaseLawInfographicEmbed
                locale={locale}
                ariaLabel={alt ?? ""}
                title={title}
            />
        );
    }

    if (src === VENEZUELA_INVOICING_REGIME_2026) {
        return (
            <VenezuelaInvoicingRegimeInfographicEmbed
                locale={locale}
                ariaLabel={alt ?? ""}
                title={title}
            />
        );
    }

    if (src === VENEZUELA_SPECIAL_TAXPAYERS_NEW_THRESHOLDS_2026) {
        return (
            <VenezuelaSpecialTaxpayersNewThresholdsInfographicEmbed
                locale={locale}
                ariaLabel={alt ?? ""}
                title={title}
            />
        );
    }

    if (src === OFAC_VENEZUELA_OCTOBER_2026_UPDATE) {
        return (
            <OfacVenezuelaOctober2026InfographicEmbed
                locale={locale}
                ariaLabel={alt ?? ""}
                title={title}
            />
        );
    }

    if (src === VENEZUELA_EXPORT_SIMPLIFICATION_2026) {
        return (
            <VenezuelaExportSimplificationInfographicEmbed
                locale={locale}
                ariaLabel={alt ?? ""}
                title={title}
            />
        );
    }

    if (src === VENEZUELA_COOPERATIVES_EXONERATION_2026) {
        return (
            <VenezuelaCooperativesExonerationInfographicEmbed
                locale={locale}
                ariaLabel={alt ?? ""}
                title={title}
            />
        );
    }

    if (src === VENEZUELA_OFF_PLAN_HOUSING_2026) {
        return (
            <VenezuelaOffPlanHousingInfographicEmbed
                locale={locale}
                ariaLabel={alt ?? ""}
                title={title}
            />
        );
    }

    if (src === VENEZUELA_ELECTRICITY_LAW_REFORM_2026) {
        return (
            <VenezuelaElectricityLawReformInfographicEmbed
                locale={locale}
                ariaLabel={alt ?? ""}
                title={title}
            />
        );
    }

    return (
        <img src={src} alt={alt ?? ""} title={title} className="max-w-full h-auto" {...rest} />
    );
}
