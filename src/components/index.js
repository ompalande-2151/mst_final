import React from "react";
import loadable from "../utils/loadable";
import Loading from "./Loading";

// Loading - No need to lazy load this component
export { default as Loading } from "./Loading";

export const Welcome = loadable(() => import("./Welcome"), {
  fallback: <Loading />,
});
export const Navbar = loadable(() => import("./layout/Navbar"), {
  fallback: <Loading />,
});
export const Footer = loadable(() => import("./layout/Footer"), {
  fallback: <Loading />,
});
export const TopAnimation = loadable(() => import("./Home/TopAnimation"), {
  fallback: <Loading />,
});
export const RoadmapSlider = loadable(() => import("./RoadmapSlider"), {
  fallback: <Loading />,
});
export const ImageText = loadable(() => import("./Solution/ImageText"), {
  fallback: <Loading />,
});
export const RightSidebarDrawer = loadable(
  () => import("./RightSidebarDrawer"),
  {
    fallback: null,
  },
);
// export const BlogCard = loadable(() => import("./BlogCard"), {
//   fallback: <Loading />,
// });
export const DisplayTweets = loadable(() => import("./DisplayTweets"), {
  fallback: <Loading />,
});

export const BlogCardSlider = loadable(() => import("./BlogCardSlider"), {
  fallback: <Loading />,
});

// Hero Section Home
export const HeroSection = loadable(() => import("./Home/HeroSection"), {
  fallback: <Loading />,
});
export const Partners = loadable(() => import("./Home/Partners"), {
  fallback: <Loading />,
});
export const PartnersPage = loadable(() => import("./Home/PartnersPage"), {
  fallback: <Loading />,
});
export const CentralizedExchange = loadable(
  () => import("./Home/CentralizedExchange"),
  {
    fallback: null,
  },
);
// New Header
export const Header = loadable(() => import("./layout/Header"), {
  fallback: <Loading />,
});
// Redefine Future Section
export const RedefineFuture = loadable(() => import("./Home/RedefineFuture"), {
  fallback: <Loading />,
});
export const WhatIsMst = loadable(() => import("./Home/WhatIsMst"), {
  fallback: <Loading />,
});
export const ProductShowcase = loadable(
  () => import("./Home/ProductShowcase"),
  {
    fallback: null,
  },
);

export const DotGrid = loadable(
  () => import("./Home/ProductShowcase/DotGrid"),
  {
    fallback: null,
  },
);
export const UseCases = loadable(() => import("./Home/UseCases"), {
  fallback: <Loading />,
});
export const Explorersection = loadable(
  () => import("./Home/Explorer/Explorersection"),
  {
    fallback: null,
  },
);

export const EcosystemSection = loadable(
  () => import("./Home/EcosystemSection"),
  {
    fallback: null,
  },
);
export const BlogSection = loadable(() => import("./Home/BlogCard"), {
  fallback: <Loading />,
});
export const MSTInstitutional = loadable(
  () => import("./Home/MSTInstitutional"),
  {
    fallback: null,
  },
);
export const MSTinstititional = loadable(
  () => import("./Home/MSTInstitutional"),
  {
    fallback: null,
  },
);
export const FAQSection = loadable(() => import("./Home/FAQSection"), {
  fallback: <Loading />,
});
// Transactions Section
export const Transactions = loadable(() => import("./Home/Transactions"), {
  fallback: <Loading />,
});

export const HeroSectionCommunity = loadable(
  () => import("./Community/HeroSection"),
  {
    fallback: null,
  },
);

export const SectionHeader3D = loadable(() => import("./SectionHeader3D"), {
  fallback: <Loading />,
});

export const WhyPartOf = loadable(() => import("./Community/WhyPartOf"), {
  fallback: <Loading />,
});

export const WaysYouCan = loadable(() => import("./Community/WaysYouCan"), {
  fallback: <Loading />,
});

export const BuildsTogether = loadable(
  () => import("./Community/BuildsTogether"),
  {
    fallback: null,
  },
);

export const WhatYouFind = loadable(() => import("./Community/WhatYouFind"), {
  fallback: <Loading />,
});

export const OpportunitiesSection = loadable(
  () => import("./Community/OpportunitiesSection"),
  {
    fallback: null,
  },
);

export const TeamAndPartnersHeroSection = loadable(
  () => import("./TeamAndPartners/HeroSection"),
  {
    fallback: null,
  },
);

export const FoundingMembers = loadable(
  () => import("./TeamAndPartners/FoundingMembers"),
  {
    fallback: null,
  },
);

export const TeamExpertise = loadable(
  () => import("./TeamAndPartners/TeamExpertise"),
  {
    fallback: null,
  },
);

export const LegalAdvisors = loadable(
  () => import("./TeamAndPartners/LegalAdvisors"),
  {
    fallback: null,
  },
);

export const PartnersSection = loadable(
  () => import("./TeamAndPartners/PartnersSection"),
  {
    fallback: null,
  },
);

export const NotificationComponent = loadable(
  () => import("./NotificationComponent"),
  {
    fallback: null,
  },
);

export const YouTubeLinkModal = loadable(
  () => import("./modals/YouTubeLinkModal"),
  {
    fallback: null,
  },
);

export const ClubCommission = loadable(
  () => import("./modals/ClubCommission"),
  {
    fallback: null,
  },
);

export const TrackPageView = loadable(() => import("./TrackPageView"), {
  fallback: <Loading />,
});

export const Notifications = loadable(() => import("./Notifications"), {
  fallback: <Loading />,
});

export const DynamicTitle = loadable(() => import("./DynamicTitle"), {
  fallback: <Loading />,
});

export const UserProfile = loadable(() => import("./Profile"), {
  fallback: <Loading />,
});

export const PerspectiveGrid = loadable(() => import("./Perspective"), {
  fallback: <Loading />,
});

export const Ambassdor = loadable(() => import("./Ambassador"), {
  fallback: <Loading />,
});

export const Cancellation = loadable(() => import("./Cancellation"), {
  fallback: <Loading />,
});

export const DashboardCards = loadable(() => import("./DashboardCards"), {
  fallback: <Loading />,
});

export const LinkedinTracker = loadable(() => import("./LinkedinTracker"), {
  fallback: <Loading />,
});

export const MstBuddy = loadable(() => import("./Home/MstBuddy"), {
  fallback: <Loading />,
});
