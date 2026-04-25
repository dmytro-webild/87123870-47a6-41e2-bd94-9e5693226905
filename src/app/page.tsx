"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardSix from '@/components/sections/feature/FeatureCardSix';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroBillboardRotatedCarousel from '@/components/sections/hero/HeroBillboardRotatedCarousel';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="compact"
        sizing="largeSizeMediumTitles"
        background="noiseDiagonalGradient"
        cardStyle="soft-shadow"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="glass"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Menu",
          id: "menu",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Visit",
          id: "visit",
        },
      ]}
      brandName="The Viet Banh Mi & Boba"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardRotatedCarousel
      background={{
        variant: "rotated-rays-animated",
      }}
      title="Biloxi's Best Bánh Mì & Boba"
      description="Foot-long sandwiches, fresh handmade ingredients, and authentic boba drinks. Made to order, just for you."
      tag="Hidden Gem"
      buttons={[
        {
          text: "View Our Menu",
          href: "#menu",
        },
      ]}
      carouselItems={[
        {
          id: "1",
          imageSrc: "http://img.b2bpic.net/free-photo/glass-jar-full-small-colorful-doughnuts_114579-53884.jpg",
          imageAlt: "authentic vietnamese banh mi sandwich",
        },
        {
          id: "2",
          imageSrc: "http://img.b2bpic.net/free-photo/lobster-roll-wooden-table_123827-30684.jpg",
          imageAlt: "authentic vietnamese banh mi sandwich",
        },
        {
          id: "3",
          imageSrc: "http://img.b2bpic.net/free-photo/papaya-salad-ingredients-include-papaya_1150-24825.jpg",
          imageAlt: "authentic vietnamese banh mi sandwich",
        },
        {
          id: "4",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-fresh-sandwiches-tray_23-2148381182.jpg",
          imageAlt: "authentic vietnamese banh mi sandwich",
        },
        {
          id: "5",
          imageSrc: "http://img.b2bpic.net/free-photo/papaya-salad-ingredients-include-papaya_1150-24821.jpg",
          imageAlt: "authentic vietnamese banh mi sandwich",
        },
        {
          id: "6",
          imageSrc: "http://img.b2bpic.net/free-photo/homemade-sandwich-filled-with-chicken-vegetables-glass-cold-carbonated-juice_181624-56464.jpg",
          imageAlt: "authentic vietnamese banh mi sandwich",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={true}
      heading={[
        {
          type: "text",
          content: "Family Owned & Operated",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/gastronomy-experts-restaurant-professional-kitchen-cooking-delicious-gourmet-dish-culinary-school-course-cooks-shooting-video-about-food-preparation-process-gastronomic-television-show_482257-44217.jpg",
          alt: "family owned restaurant kitchen",
        },
      ]}
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          brand: "Bánh Mì",
          name: "Grilled Pork Bánh Mì",
          price: "$7.50",
          rating: 5,
          reviewCount: "120+",
          imageSrc: "http://img.b2bpic.net/free-photo/philly-cheesesteak-sandwich_123827-22043.jpg",
        },
        {
          id: "p2",
          brand: "Bánh Mì",
          name: "Beef Bánh Mì",
          price: "$7.99",
          rating: 5,
          reviewCount: "95+",
          imageSrc: "http://img.b2bpic.net/free-photo/onion-rings-with-fried-shrimps-table_140725-5355.jpg",
        },
        {
          id: "p3",
          brand: "Bánh Mì",
          name: "Meatball Bánh Mì",
          price: "$7.25",
          rating: 5,
          reviewCount: "80+",
          imageSrc: "http://img.b2bpic.net/free-photo/sausage-hot-dog-with-whipped-ayran_140725-6332.jpg",
        },
        {
          id: "p4",
          brand: "Appetizer",
          name: "Firecracker Shrimp",
          price: "$6.00",
          rating: 4,
          reviewCount: "50+",
          imageSrc: "http://img.b2bpic.net/free-photo/canapes-shots-with-fried-prawns-tomato-sauce-side-view_141793-3078.jpg",
        },
        {
          id: "p5",
          brand: "Drinks",
          name: "Jasmine Milk Tea",
          price: "$5.00",
          rating: 5,
          reviewCount: "200+",
          imageSrc: "http://img.b2bpic.net/free-photo/fresh-vegetable-noodle-spring-roll-diet-food-clean-food-salad_1339-5131.jpg",
        },
        {
          id: "p6",
          brand: "Drinks",
          name: "Vietnamese Coffee",
          price: "$4.50",
          rating: 5,
          reviewCount: "150+",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-beef-doner-bread-with-pickled-green-pepper-wooden-platter_140725-11842.jpg",
        },
      ]}
      title="Menu Highlights"
      description="Foot-long for under $8. Fresh never-frozen ingredients."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwelve
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          name: "Local Foodie",
          imageSrc: "http://img.b2bpic.net/free-photo/love-concept-with-happy-couple-spending-time-together_23-2149068845.jpg",
        },
        {
          id: "t2",
          name: "Visitor",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-excited-shopaholic-staring-accessories-shop-window-holding-shopping-bags-standing-store-outside-front-view-through-glass-window-shopping-concept_74855-11777.jpg",
        },
        {
          id: "t3",
          name: "Boba Fan",
          imageSrc: "http://img.b2bpic.net/free-photo/fashionable-handsome-male-student-with-thick-beard-sitting-wooden-table-with-mug-drinking-coffee-having-happy-cheerful-face-expression_273609-1763.jpg",
        },
        {
          id: "t4",
          name: "Regular",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-drinks-coffee-with-gingerbread-boy-cafe-street_169016-49028.jpg",
        },
        {
          id: "t5",
          name: "Happy Customer",
          imageSrc: "http://img.b2bpic.net/free-photo/merry-young-adult-enjoying-christmas-conversation-video-call-room-decorated-festivity-celebration-talking-woman-preparing-drink-wine-kitchen-with-joyful-ornaments_482257-28400.jpg",
        },
      ]}
      cardTitle="Why People Love Us"
      cardTag="Reviews"
      cardAnimation="slide-up"
    />
  </div>

  <div id="secret-menu" data-section="secret-menu">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "Do you have a secret drink?",
          content: "Yes, ask our staff for the 'Dragon Fruit Boba Sparkler'!",
        },
        {
          id: "f2",
          title: "Can I customize sweetness?",
          content: "Absolutely! Just let us know your preferred sweetness level.",
        },
        {
          id: "f3",
          title: "Fresh Taro?",
          content: "Yes, we use real fresh taro chunks - never powder!",
        },
      ]}
      title="Secret Menu"
      description="Ask our staff about our hidden creations!"
      faqsAnimation="blur-reveal"
      imageSrc="http://img.b2bpic.net/free-photo/tuna-sandwich-table_140725-5557.jpg"
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="gallery" data-section="gallery">
      <FeatureCardSix
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          title: "Massive Portions",
          description: "Foot-long and packed with flavor.",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-indian-drinks-arrangement_23-2149312382.jpg",
        },
        {
          title: "Fresh Ingredients",
          description: "Never frozen, always fresh.",
          imageSrc: "http://img.b2bpic.net/free-photo/fast-food-restaurant-table_7939-2867.jpg",
        },
        {
          title: "Handmade Boba",
          description: "Real ingredients, real taste.",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-salad-sandwiches-with-bread_23-2148640171.jpg",
        },
      ]}
      title="Food Gallery"
      description="A glimpse into our delicious, fresh offerings."
    />
  </div>

  <div id="visit" data-section="visit">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Visit Us"
      title="Come Say Hello!"
      description="Biloxi, MS | Open Daily. Stop by for the best Bánh Mì on the Gulf Coast."
      imageSrc="http://img.b2bpic.net/free-photo/full-shot-man-delivering-box_23-2148773400.jpg"
      mediaPosition="right"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Hours",
          items: [
            {
              label: "Mon-Sun 10am-9pm",
              href: "#",
            },
          ],
        },
        {
          title: "Contact",
          items: [
            {
              label: "Biloxi, MS",
              href: "#",
            },
            {
              label: "Call Us",
              href: "tel:1234567890",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 The Viet Banh Mi & Boba"
      bottomRightText="Built with love for Biloxi"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
