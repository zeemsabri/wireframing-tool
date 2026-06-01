import React from 'react';
// Import all components from their individual files
import { Alert, AlertIcon, renderAlert } from './components/Alert.jsx';
import { renderContainer } from "./components/Container.jsx";
import { renderAccordion } from "./components/Accordion.jsx";
import { renderAudioPlayer } from "./components/AudioPlayer.jsx";
import { renderAvatar } from "./components/Avatar.jsx";
import { renderBadge } from "./components/Badge.jsx";
import { renderBlogListSection } from "./components/BlogListSection.jsx";
import { renderBlogPostCard } from "./components/BlogPostCard.jsx";
import { renderBreadcrumbs } from "./components/Breadcrumbs.jsx";
import { renderButton } from "./components/Button.jsx";
import { renderCallToAction } from "./components/CallToAction.jsx";
import { renderCard } from "./components/Card.jsx";
import { renderCheckbox } from "./components/Checkbox.jsx";
import { renderColumn } from "./components/Column.jsx";
import { renderComment } from "./components/Comment.jsx";
import { renderContactForm } from "./components/ContactForm.jsx";
import { renderDivider } from "./components/Divider.jsx";
import { renderFeatureList } from "./components/FeatureList.jsx";
import { renderFileUpload } from "./components/FileUpload.jsx";
import { renderFooter } from "./components/Footer.jsx";
import { renderGallerySection } from "./components/GallerySection.jsx";
import { renderGrid } from "./components/Grid.jsx";
import { renderHeading } from "./components/Heading.jsx";
import { renderHeroSection } from "./components/HeroSection.jsx";
import { renderHr } from "./components/Hr.jsx";
import { renderImage } from "./components/Image.jsx";
import { renderInput } from "./components/Input.jsx";
import { renderList } from "./components/List.jsx";
import { renderLoadingSpinner } from "./components/LoadingSpinner.jsx";
import { renderMap } from "./components/Map.jsx";
import { renderModal } from "./components/Modal.jsx";
import { renderNavbar } from "./components/Navbar.jsx";
import { renderPagination } from "./components/Pagination.jsx";
import { renderPricingCard } from "./components/PricingCard.jsx";
import { renderPricingPlansSection } from "./components/PricingPlansSection.jsx";
import { renderProductCard } from "./components/ProductCard.jsx";
import { renderProgressBar } from "./components/ProgressBar.jsx";
import { renderQuote } from "./components/Quote.jsx";
import { renderRadio } from "./components/Radio.jsx";
import { renderSearchInput } from "./components/SearchInput.jsx";
import { renderSection } from "./components/Section.jsx";
import { renderSelect } from "./components/Select.jsx";
import { renderShoppingCartSummary } from "./components/ShoppingCartSummary.jsx";
import { renderSimpleFooter } from "./components/SimpleFooter.jsx";
import { renderSimpleHeader } from "./components/SimpleHeader.jsx";
import { renderSocialLinks } from "./components/SocialLinks.jsx";
import { renderSpacer } from "./components/Spacer.jsx";
import { renderSubheading } from "./components/Subheading.jsx";
import { renderTable } from "./components/Table.jsx";
import { renderTabs } from "./components/Tabs.jsx";
import { renderTeamGridSection } from "./components/TeamGridSection.jsx";
import { renderTeamMember } from "./components/TeamMember.jsx";
import { renderTestimonial } from "./components/Testimonial.jsx";
import { renderTestimonialCarousel } from "./components/TestimonialCarousel.jsx";
import { renderText } from "./components/Text.jsx";
import { renderTextarea } from "./components/Textarea.jsx";
import { renderVideoPlayer } from "./components/VideoPlayer.jsx";

export const COMPONENT_DEFS = {
    Alert: renderAlert,
    Container: renderContainer,
    Accordion: renderAccordion,
    AudioPlayer: renderAudioPlayer,
    Avatar: renderAvatar,
    Badge: renderBadge,
    BlogList: renderBlogListSection,
    BlogPost: renderBlogPostCard,
    Breadcrumbs: renderBreadcrumbs,
    Button: renderButton,
    CallToAction: renderCallToAction,
    Card: renderCard,
    Checkbox: renderCheckbox,
    Column: renderColumn,
    Comment: renderComment,
    ContactForm: renderContactForm,
    Divider: renderDivider,
    FeatureList: renderFeatureList,
    FileUpload: renderFileUpload,
    Footer: renderFooter,
    GallerySection: renderGallerySection,
    Grid: renderGrid,
    Heading: renderHeading,
    HeroSection: renderHeroSection,
    HR: renderHr,
    Image: renderImage,
    Input: renderInput,
    List: renderList,
    LoadingSpinner: renderLoadingSpinner,
    Map: renderMap,
    Modal: renderModal,
    Navbar: renderNavbar,
    Pagination: renderPagination,
    PricingCard: renderPricingCard,
    PricingPlansSection: renderPricingPlansSection,
    ProductCard: renderProductCard,
    ProgressBar: renderProgressBar,
    Quote: renderQuote,
    Radio: renderRadio,
    SearchInput: renderSearchInput,
    Section: renderSection,
    Select: renderSelect,
    ShoppingCartSummary: renderShoppingCartSummary,
    SimpleFooter: renderSimpleFooter,
    SimpleHeader: renderSimpleHeader,
    SocialLinks: renderSocialLinks,
    Spacer: renderSpacer,
    Subheading: renderSubheading,
    Table: renderTable,
    Tabs: renderTabs,
    TeamGridSection: renderTeamGridSection,
    TeamMember: renderTeamMember,
    Testimonial: renderTestimonial,
    TestimonialCarousel: renderTestimonialCarousel,
    Text: renderText,
    Textarea: renderTextarea,
    VideoPlayer: renderVideoPlayer,
};
