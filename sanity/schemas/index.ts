import { withRichTextFields } from "./richTextFields";
import formSubmission from "./formSubmission";
import { SchemaTypeDefinition } from "sanity";
import siteSettings from "./siteSettings";
import sitemapSettings from "./sitemapSettings";
import headerSettings from "./headerSettings";
import footerSettings from "./footerSettings";
import homeSEOSettings from "./homeSEOSettings";
import homeHeroSection from "./homeHeroSection";
import homeWelcomeSection from "./homeWelcomeSection";
import homeCostValueInterestSection from "./homeCostValueInterestSection";
import homePropertiesSection from "./homePropertiesSection";
import homeFeaturedPropertiesSection from "./homeFeaturedPropertiesSection";
import homeContactUsSection from "./homeContactUsSection";
import homeNeighborhoodSection from "./homeNeighborhoodSection";
import homeWhyChooseUsSection from "./homeWhyChooseUsSection";
import homeMarqueeSection from "./homeMarqueeSection";
import homeAboutUsSection from "./homeAboutUsSection";
import homeTestimonialsSection from "./homeTestimonialsSection";
import homeLatestBlogsSection from "./homeLatestBlogsSection";
import homeFAQSection from "./homeFAQSection";
import homeGetInTouchSection from "./homeGetInTouchSection";
import homeContactSection from "./homeContactSection";
import buildingPhilosophySection from "./buildingPhilosophySection";
import homeBuyerPathwaysSection from "./homeBuyerPathwaysSection";
import homeStandardInclusionsSection from "./homeStandardInclusionsSection";
import homeOffPlanConfidenceSection from "./homeOffPlanConfidenceSection";
import homeHowWeWorkSection from "./homeHowWeWorkSection";
import whatWeDoSection from "./whatWeDoSection";
import aboutSEOSettings from "./aboutSEOSettings";
import aboutBannerSection from "./aboutBannerSection";
import aboutTwoImageSection from "./aboutTwoImageSection";
import aboutContentSection from "./aboutContentSection";
import aboutPremiumDevelopmentsSection from "./aboutPremiumDevelopmentsSection";
import aboutTestimonialsSection from "./aboutTestimonialsSection";
import aboutCTASection from "./aboutCTASection";
import aboutSalesProcessSection from "./aboutSalesProcessSection";
import aboutPromiseSection from "./aboutPromiseSection";
import teamSEOSettings from "./teamSEOSettings";
import teamBannerSection from "./teamBannerSection";
import teamExecutiveTeamSection from "./teamExecutiveTeamSection";
import mediaSEOSettings from "./mediaSEOSettings";
import mediaBannerSection from "./mediaBannerSection";
import mediaCardsSection from "./mediaCardsSection";
import mediaFeaturedArticleSection from "./mediaFeaturedArticleSection";
import workWithUsSEOSettings from "./workWithUsSEOSettings";
import workWithUsBannerSection from "./workWithUsBannerSection";
import investorsSEOSettings from "./investorsSEOSettings";
import investorsBannerSection from "./investorsBannerSection";
import investorsHeroSection from "./investorsHeroSection";
import investorsOpportunitiesSection from "./investorsOpportunitiesSection";
import investorsWhyInvestSection from "./investorsWhyInvestSection";
import investorsHowItWorksSection from "./investorsHowItWorksSection";
import investorsWhoInvestmentForSection from "./investorsWhoInvestmentForSection";
import investorsDevelopmentApproachSection from "./investorsDevelopmentApproachSection";
import investorsRiskManagementSection from "./investorsRiskManagementSection";
import investorsFAQSection from "./investorsFAQSection";
import investorsTestimonialsSection from "./investorsTestimonialsSection";
import investorsBuildValueSection from "./investorsBuildValueSection";
import workWithUsWhyWorkWithUsSection from "./workWithUsWhyWorkWithUsSection";
import workWithUsBecomeContractorSection from "./workWithUsBecomeContractorSection";
import workWithUsRaisingTheBarSection from "./workWithUsRaisingTheBarSection";
import howWeBuildSEOSettings from "./howWeBuildSEOSettings";
import howWeBuildBannerSection from "./howWeBuildBannerSection";
import howWeBuildBuildingProcessSection from "./howWeBuildBuildingProcessSection";
import howWeBuildPhasesSection from "./howWeBuildPhasesSection";
import howWeBuildCTASection from "./howWeBuildCTASection";
import faqPageSEOSettings from "./faqPageSEOSettings";
import faqPageBannerSection from "./faqPageBannerSection";
import faqPageContentSection from "./faqPageContentSection";
import sellYourLandSEOSettings from "./sellYourLandSEOSettings";
import sellYourLandBannerSection from "./sellYourLandBannerSection";
import sellYourLandMainContentSection from "./sellYourLandMainContentSection";
import sellYourLandHowItWorksSection from "./sellYourLandHowItWorksSection";
import sellYourLandContactFormSection from "./sellYourLandContactFormSection";
import blogsSEOSettings from "./blogsSEOSettings";
import blogsBannerSection from "./blogsBannerSection";
import blogsCategoryFiltersSection from "./blogsCategoryFiltersSection";
import blogsFeaturedArticlesSection from "./blogsFeaturedArticlesSection";
import blogsInternalCtaSection from "./blogsInternalCtaSection";
import blogsSidebarSection from "./blogsSidebarSection";
import blogsFooterCtaSection from "./blogsFooterCtaSection";
import resourcesSEOSettings from "./resourcesSEOSettings";
import resourcesBannerSection from "./resourcesBannerSection";
import resourcesContentSection from "./resourcesContentSection";
import accessibilitySEOSettings from "./accessibilitySEOSettings";
import accessibilityBannerSection from "./accessibilityBannerSection";
import accessibilityContentSection from "./accessibilityContentSection";
import warrantiesGuaranteesSEOSettings from "./warrantiesGuaranteesSEOSettings";
import warrantiesGuaranteesBannerSection from "./warrantiesGuaranteesBannerSection";
import warrantiesGuaranteesContentSection from "./warrantiesGuaranteesContentSection";
import trustStripItem from "./trustStripItem";
import legalSEOSettings from "./legalSEOSettings";
import legalBannerSection from "./legalBannerSection";
import legalContentSection from "./legalContentSection";
import privacyPolicySEOSettings from "./privacyPolicySEOSettings";
import privacyPolicyBannerSection from "./privacyPolicyBannerSection";
import privacyPolicyContentSection from "./privacyPolicyContentSection";
import propertiesSEOSettings from "./propertiesSEOSettings";
import propertiesBannerSection from "./propertiesBannerSection";
import propertiesHeroSection from "./propertiesHeroSection";
import propertiesIntroSection from "./propertiesIntroSection";
import propertiesBelmontFocusSection from "./propertiesBelmontFocusSection";
import propertiesTypesExplainerSection from "./propertiesTypesExplainerSection";
import propertiesOffPlanTurnkeySection from "./propertiesOffPlanTurnkeySection";
import propertiesBuyerPathwaysSection from "./propertiesBuyerPathwaysSection";
import propertiesFAQsSection from "./propertiesFAQsSection";
import propertiesFinalCTASection from "./propertiesFinalCTASection";
import propertiesInquireSection from "./propertiesInquireSection";
import portfolioSEOSettings from "./portfolioSEOSettings";
import portfolioBannerSection from "./portfolioBannerSection";
import contactUsSEOSettings from "./contactUsSEOSettings";
import contactUsBannerSection from "./contactUsBannerSection";
import contactUsFormSection from "./contactUsFormSection";
import contactUsInfoSection from "./contactUsInfoSection";
import contactUsMapSection from "./contactUsMapSection";
import seoAndOtherPages from "./properties";
import property from "./property";
import blog from "./blog";
import {
  blogBodyVideo,
  blogBodyTable,
  blogBodyCallout,
  blogBodyDivider,
  blogBodyCodeBlock,
} from "./blogRichTextBlockTypes";

export const schemaTypes: SchemaTypeDefinition[] = [
  siteSettings,
  sitemapSettings,
  headerSettings,
  footerSettings,
  homeSEOSettings,
  homeHeroSection,
  homeWelcomeSection,
  homeCostValueInterestSection,
  homePropertiesSection,
  homeFeaturedPropertiesSection,
  homeContactUsSection,
  homeNeighborhoodSection,
  homeWhyChooseUsSection,
  homeMarqueeSection,
  homeAboutUsSection,
  homeTestimonialsSection,
  homeLatestBlogsSection,
  homeFAQSection,
  homeGetInTouchSection,
  homeContactSection,
  buildingPhilosophySection,
  homeBuyerPathwaysSection,
  homeStandardInclusionsSection,
  homeOffPlanConfidenceSection,
  homeHowWeWorkSection,
  whatWeDoSection,
  aboutSEOSettings,
  aboutBannerSection,
  aboutTwoImageSection,
  aboutContentSection,
  aboutPremiumDevelopmentsSection,
  aboutTestimonialsSection,
  aboutCTASection,
  aboutSalesProcessSection,
  aboutPromiseSection,
  teamSEOSettings,
  teamBannerSection,
  teamExecutiveTeamSection,
  mediaSEOSettings,
  mediaBannerSection,
  mediaCardsSection,
  mediaFeaturedArticleSection,
  workWithUsSEOSettings,
  workWithUsBannerSection,
  workWithUsWhyWorkWithUsSection,
  workWithUsBecomeContractorSection,
  workWithUsRaisingTheBarSection,
  investorsSEOSettings,
  investorsBannerSection,
  investorsHeroSection,
  investorsOpportunitiesSection,
  investorsWhyInvestSection,
  investorsHowItWorksSection,
  investorsWhoInvestmentForSection,
  investorsDevelopmentApproachSection,
  investorsRiskManagementSection,
  investorsFAQSection,
  investorsTestimonialsSection,
  investorsBuildValueSection,
  howWeBuildSEOSettings,
  howWeBuildBannerSection,
  howWeBuildBuildingProcessSection,
  howWeBuildPhasesSection,
  howWeBuildCTASection,
  faqPageSEOSettings,
  faqPageBannerSection,
  faqPageContentSection,
  sellYourLandSEOSettings,
  sellYourLandBannerSection,
  sellYourLandMainContentSection,
  sellYourLandHowItWorksSection,
  sellYourLandContactFormSection,
  blogsSEOSettings,
  blogsBannerSection,
  blogsCategoryFiltersSection,
  blogsFeaturedArticlesSection,
  blogsInternalCtaSection,
  blogsSidebarSection,
  blogsFooterCtaSection,
  resourcesSEOSettings,
  resourcesBannerSection,
  resourcesContentSection,
  accessibilitySEOSettings,
  accessibilityBannerSection,
  accessibilityContentSection,
  warrantiesGuaranteesSEOSettings,
  warrantiesGuaranteesBannerSection,
  warrantiesGuaranteesContentSection,
  trustStripItem,
  legalSEOSettings,
  legalBannerSection,
  legalContentSection,
  privacyPolicySEOSettings,
  privacyPolicyBannerSection,
  privacyPolicyContentSection,
  propertiesSEOSettings,
  propertiesBannerSection,
  propertiesHeroSection,
  propertiesIntroSection,
  propertiesBelmontFocusSection,
  propertiesTypesExplainerSection,
  propertiesOffPlanTurnkeySection,
  propertiesBuyerPathwaysSection,
  propertiesFAQsSection,
  propertiesFinalCTASection,
  propertiesInquireSection,
  portfolioSEOSettings,
  portfolioBannerSection,
  contactUsSEOSettings,
  contactUsBannerSection,
  contactUsFormSection,
  contactUsInfoSection,
  contactUsMapSection,
  seoAndOtherPages,
  property,
  blogBodyVideo,
  blogBodyTable,
  blogBodyCallout,
  blogBodyDivider,
  blogBodyCodeBlock,
  blog,
 ].map(withRichTextFields);

// Append after the content-field transform so stored submission fields stay exact.
schemaTypes.push(formSubmission);
