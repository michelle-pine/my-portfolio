import CaseStudy from '../projects/CaseStudy';
import DesignSystemImg from '../media/project-media/case-studies/design-system.svg';
import ModernCoverImg from '../media/project-media/modern-design-system/cover.webp';
import GlobalHomeImg from '../media/project-media/modern-design-system/global-home.webp';
import RecordBeforeImg from '../media/project-media/modern-design-system/record-before.webp';
import RecordAfterImg from '../media/project-media/modern-design-system/record-after.webp';
import ReportBuilderImg from '../media/project-media/modern-design-system/report-builder.webp';
import DashboardInlineDialogImg from '../media/project-media/modern-design-system/dashboard-inline-dialog.webp';
import HubSpotBeforeAfterImg from '../media/project-media/hubspot/redesign-before-after.jpg';
import ClassicContactRecordImg from '../media/project-media/hubspot/classic-contact-record.png';
import RefreshSegmentsImg from '../media/project-media/hubspot/refresh-segments.png';
import RefreshCompanyRecordImg from '../media/project-media/hubspot/refresh-company-record.png';
import RefreshBoardViewImg from '../media/project-media/hubspot/refresh-board-view.png';
import RefreshContactsIndexImg from '../media/project-media/hubspot/refresh-contacts-index.png';
import DataModelCoverImg from '../media/project-media/data-model/cover.webp';
import DataModelOverviewImg from '../media/project-media/data-model/overview.webp';
import EmailEditorImg from '../media/project-media/case-studies/email-editor.svg';
import BookBubHomeImg from '../media/project-media/bookbub/home.webp';
import BookBubBookPageImg from '../media/project-media/bookbub/book-page.webp';
import BookBubDealsImg from '../media/project-media/bookbub/deals.webp';
import BookBubEmailImg from '../media/project-media/bookbub/email.webp';
import BookBubCoverImg from '../media/project-media/bookbub/cover.webp';

// Professional work, shown as case studies. Each entry renders with the shared
// CaseStudy page, so adding one only requires data and a cover image.
const caseStudies = [
  {
    title: 'Trellis Design System',
    url: 'modernized-design-system',
    year: 2026,
    type: ['professional', 'coding', 'design'],
    image: ModernCoverImg,
    description:
      "A new library of 90+ composable components, with HubSpot's legacy components themed to match it, so old and new look like one product.",
    tags: ['design system', 'component library', 'design tokens', 'theming', 'shadcn', 'base ui', 'stylex', 'claude skills', 'codemods', 'composition', 'accessibility', 'react', 'typescript', 'hubspot'],
    caseStudy: {
      // Served from public/decks.
      deck: {
        src: 'decks/trellis-case-study.html',
        title: 'Trellis Design System Case Study',
        caption: 'The full process, as a presentation.',
      },
      organization: 'HubSpot',
      role: 'Frontend Technical Lead II, now Senior Software Engineer II – Design System',
      timeline: '2026 – Present',
      summary: [
        "With HubSpot's existing UI fully tokenized, we had the opportunity to introduce a brand-new library of 90+ components. It's already being adopted across the company, notably on the universal record page, in the unified report builder and on the new global home.",
        "The library has two layers. The base is a flexible, composition-focused primitive layer. Its API follows [shadcn/ui](https://ui.shadcn.com)'s battle-tested patterns and wraps headless [Base UI](https://base-ui.com) components, with custom architecture for complex components such as chips, timelines, trees and custom inline dialogs. On top of it sits a more opinionated, out-of-the-box layer with minimal props and configuration.",
        "The Trellis theme entered public beta on June 30, 2026 and reached every customer on August 31, 2026. It updated colors, typography, border radii, icons, spacing, elevation, and motion across the CRM, and retired orange primary buttons because orange on white doesn't meet WCAG 2.1 AA contrast.",
      ],
      highlights: [
        'Introduced 90+ new components, adopted across HubSpot, including the universal record, the unified report builder and global home.',
        "Brought the new design to screens that haven't migrated yet: legacy components are themed to look like the new library, even though their APIs are entirely different.",
        'Migrated product code to the new APIs with specialized Claude skills, refined against real product code until they worked in most cases.',
        "Designed a composition-first primitive layer that follows shadcn's API and wraps headless Base UI components.",
        'Built custom architecture for complex components such as chips, timelines, trees and custom inline dialogs.',
        'Layered an opinionated, out-of-the-box API with minimal props over the primitives.',
        'Moved styling from the deprecated styled-components library to StyleX.',
      ],
      sections: [
        {
          heading: 'How it rolled out',
          intro:
            "A design system that thousands of applications depend on can't be replaced all at once, so the move happened in five steps:",
          ordered: true,
          items: [
            "Transitional migration: we tokenized the entirety of HubSpot's existing UI in a backwards-compatible way. Every legacy component got a tokenized replacement with an equivalent prop API, so codemods could swap it in 1:1 across roughly 2,000 frontend applications and libraries. See [the token migration](/projects/design-system-migration).",
            'Tentative retheme: with every component tokenized, a new theme could ship on the existing components. It was shown at INBOUND 2025, and customers could choose whether to switch to it.',
            'Refined Trellis theme and modernized components: we refined that theme into the Trellis theme and built the new library of 90+ components with it. The new components have completely different, non-backwards-compatible APIs.',
            'Forward-compatible theme: we themed the transitional components to match Trellis, so customers see the new design everywhere, whether or not a screen has moved to the new library yet.',
            'Rollout of modernized components: because old and new already look alike, teams adopt the new library a page or a component at a time, without visual seams between them on the same screen.',
          ],
        },
        {
          heading: 'Moving product code to the new APIs',
          items: [
            "Moving to the new components is more complex than the 1:1 codemods, because the APIs don't line up. Highly specialized Claude skills map between the old components and the new ones.",
            'We built those skills incrementally: start with a more general prompt, test it against real product code, refine it where it fails, and test again, repeating until the skills worked in most cases.',
            'The new library is styled with StyleX, replacing the deprecated styled-components library. StyleX compiles styles to atomic CSS at build time instead of injecting them at runtime.',
          ],
        },
        {
          heading: 'Where it ships',
          items: [
            'Universal record: the redesigned record page for contacts, companies, deals and tickets, with a two-column layout, a customizable header and sidebar, and tabs for the overview and activity. It is in beta alongside the classic view.',
            "Unified report builder: one builder that combines HubSpot's single-object and custom report builders, with manual, AI and template starting points. It entered public beta in December 2026.",
            "Global home: a new home page that gathers the day's priorities into one place: follow-ups, agent suggestions, and pipeline, meeting and task summaries.",
          ],
        },
      ],
      stack: ['React', 'TypeScript', 'StyleX', 'shadcn/ui patterns', 'Base UI', 'Design Tokens', 'Codemods', 'Claude skills', 'Figma'],
      hero: {
        src: GlobalHomeImg,
        alt: "HubSpot's new global home. A \"Good afternoon\" greeting and headline sit above cards for connecting a Google inbox and calendar, a LinkedIn Premium offer, and ten medium-priority tasks due today, with an \"Ask anything\" AI prompt at the bottom. A \"Your day at a glance\" sidebar counts 0 meetings, 6 tasks due today and 0 activities.",
        caption: 'Global home, a new app built on the component library.',
      },
      gallery: [
        {
          src: RecordBeforeImg,
          alt: "HubSpot's classic contact record: contact details and property cards on the left, an activity timeline in the middle, and cards for associated companies, deals and leads on the right.",
          caption: 'Before: the classic record page. Image: HubSpot Knowledge Base.',
        },
        {
          src: RecordAfterImg,
          alt: 'The universal record page for a test contact: a full-width header with the contact\'s name, title, email, and Email and Call buttons; Overview, Activities, Revenue and Intelligence tabs; an activity timeline of upcoming tasks and meetings with filters; and a right sidebar of key information and the associated company.',
          caption: 'After: the universal record page, built on the new library. Screenshot from my own portal, with test data.',
        },
        {
          src: ReportBuilderImg,
          alt: "HubSpot's unified report builder: a left panel for the data source, visualization and axes, an Add data fields search listing contact, company and deal properties, and a vertical bar chart of contacts by create date.",
          caption: 'The unified report builder. Cropped still from a public YouTube tutorial.',
        },
        {
          src: DashboardInlineDialogImg,
          alt: 'A HubSpot sales dashboard with the dashboard picker open: an inline dialog anchored under the "Sales Dashboard" title, with All, Favorites and My dashboards tabs, a search field, the dashboard list, a Manage dashboards link and a Close button. Behind it are an activity feed and a card of contact and deal totals.',
          caption: 'A reporting dashboard, with the dashboard picker open. The picker is built on Inline Dialog, a component I built. Screenshot from my own portal, with test data.',
        },
        {
          src: HubSpotBeforeAfterImg,
          alt: "Side-by-side comparison of HubSpot's CRM: the classic theme with a contacts table and orange 'Add contacts' button, and the Trellis theme with a lighter deals table and dark 'Add deals' button.",
          caption: 'Before and after: the classic theme and the Trellis theme. Image: Eye-Able.',
        },
      ],
      links: [
        {
          to: 'https://community.hubspot.com/t/hubspots-new-design-brings-your-work-into-focus/151517',
          text: "HubSpot's redesign announcement",
          icon: 'fa-bullhorn',
        },
        {
          to: 'https://eye-able.com/blog/hubspot-drops-orange-how-accessibility-reshaped-the-crm-s-design',
          text: 'Eye-Able: how accessibility reshaped HubSpot',
          icon: 'fa-newspaper-o',
        },
        {
          to: 'https://knowledge.hubspot.com/records/understand-the-default-record-layout',
          text: 'HubSpot Knowledge Base: the updated record layout',
          icon: 'fa-book',
        },
        {
          to: 'https://anotherorangemorning.com/hubspot-updates/new-report-builder-unified',
          text: 'Another Orange Morning: the unified report builder',
          icon: 'fa-newspaper-o',
        },
        {
          to: 'https://www.linkedin.com/posts/garoaroian_hubspot-just-gave-the-record-page-the-glow-up-share-7469755271179878400-3Ef_/',
          text: "Garo Aroian on the record page's glow-up",
          icon: 'fa-linkedin',
        },
        {
          to: 'https://www.youtube.com/watch?v=9sMAMys8Otw',
          text: 'Video: a tour of the new report builder',
          icon: 'fa-youtube-play',
        },
      ],
      note: {
        icon: 'fa-lock',
        text: "The source code is proprietary; the screenshots are from HubSpot's public documentation and coverage. I'm happy to walk through the component architecture in more detail.",
      },
    },
  },
  {
    title: 'Design System Token Migration',
    url: 'design-system-migration',
    year: 2025,
    type: ['professional', 'coding', 'design'],
    image: DesignSystemImg,
    description:
      'Tokenized 200+ UI components across roughly 2,000 apps, paving the way for Trellis.',
    tags: ['design tokens', 'codemods', 'accessibility', 'react', 'typescript', 'hubspot', 'redesign', 'wcag'],
    caseStudy: {
      organization: 'HubSpot',
      role: 'Frontend Technical Lead II – Design System',
      timeline: '2025',
      summary: [
        "As a technical lead on HubSpot's Design System team, I help maintain the company's most widely adopted evergreen UI library: a mission-critical dependency that powers thousands of downstream applications and shared libraries.",
        'I led and enabled a company-wide migration of 200+ UI components to a token-based design system, shaping component APIs so the migration could be automated with codemods across roughly 2,000 frontend applications and libraries.',
        "That migration made HubSpot's first visual refresh possible: a new theme on the existing components, shown at INBOUND 2025, that customers could choose to switch to. Because the components read their styles from tokens, the new look could ship across the product without changing their APIs.",
        'The tokens also made the next step possible: [the Trellis Design System](/projects/modernized-design-system), a new library of 90+ components. Because every legacy component is tokenized, it can be themed to match Trellis, so teams adopt the new library a page at a time without visual seams.',
      ],
      quote: {
        text: 'When you have hundreds of components each behaving in its own way, there\'s no realistic path to making them accessible one by one.',
        source: 'Eye-Able, “HubSpot drops orange”',
        href: 'https://eye-able.com/blog/hubspot-drops-orange-how-accessibility-reshaped-the-crm-s-design',
      },
      highlights: [
        "Drove the largest migration in HubSpot's history, spanning roughly 2,000 frontend applications and libraries.",
        'Optimized component APIs for automated codemod compatibility.',
        'Kept a library with thousands of dependents reliable and backwards compatible throughout continuous delivery.',
        'Partnered with principal designers and cross-functional engineering teams to architect and roll out modernized, accessible component libraries.',
      ],
      stack: ['React', 'TypeScript', 'Design Tokens', 'Codemods', 'WCAG', 'Figma'],
      // The refreshed theme from step 2 of the rollout, shown ahead of INBOUND
      // 2025, compared with the classic record page.
      gallery: [
        {
          src: ClassicContactRecordImg,
          alt: "A contact record in HubSpot's classic theme: a dark slate top navigation bar, the contact's profile, action icons and properties on the left, an activity timeline of tickets, tasks and notes in the middle, and cards for the associated company, deals and tickets on the right.",
          caption: 'Before: a contact record in the classic theme. Image: HubSpot Blog.',
        },
        {
          src: RefreshCompanyRecordImg,
          alt: "A company record in the refreshed theme: a profile card with action buttons and a snapshot on the left, company details, a website visits chart and tag chips in the middle, and collapsible cards for contacts, deals, companies, tickets and attachments on the right.",
          caption: 'After: a company record in the refreshed theme, built on the tokenized components. Image: HubSpot Product Blog.',
        },
        {
          src: RefreshContactsIndexImg,
          alt: "A contacts table in the refreshed theme with colored status badges such as Drafted, Needs review, New, Prospect, Customer and Hot prospect, and an open View type menu offering table, board, calendar, map, Gantt and report views.",
          caption: 'A contacts table, with higher-contrast status badges. Image: HubSpot Product Blog.',
        },
        {
          src: RefreshBoardViewImg,
          alt: "Companies in a board view in the refreshed theme, grouped into pipeline stage columns with tags such as Important, Big deal and Urgent, beside an open Copilot chat panel summarizing the pipeline.",
          caption: 'A board view, with the AI assistant set apart by its own visual treatment. Image: HubSpot Product Blog.',
        },
        {
          src: RefreshSegmentsImg,
          alt: "HubSpot's Segments page in the refreshed theme: a dark plum navigation bar and sidebar, a white intro panel with a black 'Create segment' button, and four segment suggestion cards with pink 'Generate suggestions' buttons.",
          caption: 'The segments page. Image: HubSpot Product Blog.',
        },
      ],
      links: [
        {
          to: 'https://product.hubspot.com/blog/designing-for-your-next-decade-growth',
          text: 'HubSpot Product Blog: Designing for your next decade of growth',
          icon: 'fa-newspaper-o',
        },
      ],
      note: {
        icon: 'fa-lock',
        text: "The source code is proprietary; the screenshots above are from HubSpot's public documentation and announcement of the refreshed theme. I'm happy to walk through the work in more detail.",
      },
    },
  },
  {
    title: 'Data Model Visualizer',
    url: 'data-model-visualizer',
    year: 2023,
    type: ['professional', 'coding', 'design'],
    image: DataModelCoverImg,
    description:
      "Interactive apps for visualizing and configuring customer data models, which grew into HubSpot's data model manager.",
    tags: ['reactflow', 'graphql', 'apollo', 'react', 'typescript', 'hubspot'],
    caseStudy: {
      organization: 'HubSpot',
      role: 'Frontend Technical Lead I – Data Model',
      timeline: 'Nov 2022 – Jan 2025',
      summary: [
        "As frontend technical lead for HubSpot's Data Model team, I architected and launched interactive applications that let customers visualize, monitor, and configure their data models.",
        'Alongside the product work, I led department-wide migrations to TypeScript, GraphQL, and React Testing Library, and set engineering standards for the team.',
      ],
      highlights: [
        'Architected interactive data model visualizations using ReactFlow, backed by Apollo and GraphQL.',
        'Led department-wide migrations to TypeScript, GraphQL, and React Testing Library, significantly reducing runtime defects and improving developer velocity.',
        'Established team best practices for reliability, frontend performance, and accessibility.',
        'Mentored engineers within and across teams, directly supporting teammate promotions.',
      ],
      sections: [
        {
          heading: 'Where it is today',
          intro:
            "The data model overview has since grown into HubSpot's full data model manager (Data Management > Data Model), available on all HubSpot plans:",
          items: [
            'Graph and table views of every object and how they connect, with show/hide filters for object groups and export of the data model as an image.',
            'Object details for properties, property groups, associations and labels, and conditional logic.',
            'Creating and editing custom properties, custom objects, associations, association labels, and association limits, plus activating or deactivating objects and associations.',
            'An Analysis tab charting how records are created, updated, deleted, and merged over time, and a Limits tab for usage limits.',
            'AI assistance: data model recommendations from a plain-language description, and Breeze Assistant for creating properties, objects, and association labels.',
          ],
        },
      ],
      stack: ['React', 'TypeScript', 'ReactFlow', 'Apollo Client', 'GraphQL', 'React Testing Library'],
      hero: {
        caption: 'An early version of the data model overview.',
        src: DataModelOverviewImg,
        alt: "HubSpot's Data model overview page, opened from Reporting > Data Management > Data Model. It shows zoom controls and groups of object cards (CRM objects, custom objects, and activities), each with a record count and a View Details button.",
      },
      links: [
        {
          to: 'https://knowledge.hubspot.com/data-management/manage-your-data-model',
          text: 'HubSpot Knowledge Base: Manage your data model',
          icon: 'fa-book',
        },
      ],
      note: {
        icon: 'fa-lock',
        text: "The source code is proprietary; the screenshot above shows the shipped feature in HubSpot. I'm happy to walk through the work in more detail.",
      },
    },
  },
  {
    title: 'Email Editor Redesign',
    url: 'email-editor-redesign',
    year: 2020,
    type: ['professional', 'coding', 'design'],
    image: EmailEditorImg,
    description:
      "A major redesign of HubSpot's core email editor interface, built with modular, custom React components.",
    tags: ['email', 'react', 'testing', 'hubspot'],
    caseStudy: {
      organization: 'HubSpot',
      role: 'Frontend Software Engineering Co-op',
      timeline: 'Jan 2020 – Jun 2021',
      summary: [
        "As a co-op, I implemented a major redesign of HubSpot's core email editor interface using modular, custom React components.",
      ],
      highlights: [
        'Built the redesigned editor interface from modular, custom React components.',
        'Refactored shared frontend libraries and applications to introduce strongly typed abstract data structures.',
        'Built automated unit and end-to-end test suites using Enzyme, Jasmine, and Selenium.',
      ],
      stack: ['React', 'JavaScript', 'Enzyme', 'Jasmine', 'Selenium'],
    },
  },
  {
    title: 'BookBub Component Library',
    url: 'bookbub-component-library',
    year: 2019,
    type: ['professional', 'coding', 'design'],
    image: BookBubCoverImg,
    description:
      'The reusable, accessible UI component library that makes up the BookBub website, built to internal design specifications.',
    tags: ['component library', 'design system', 'accessibility', 'react', 'ruby on rails', 'postgresql', 'bookbub'],
    caseStudy: {
      organization: 'BookBub',
      role: 'Full-Stack Software Engineering Co-op',
      timeline: 'Jan 2019 – Dec 2019',
      summary: [
        "At BookBub, our team built the reusable UI component library that makes up the BookBub website. Every page is assembled from these shared pieces: navigation and search, category filters, deal cards, book pages, and sidebar panels.",
        "The components adhere strictly to BookBub's design specifications and web accessibility standards, so pages stay visually consistent and usable as the site grows. Alongside the library, I worked across the full stack.",
      ],
      highlights: [
        'Built reusable, accessible UI components to internal design specifications.',
        'Components are shared across the site: headers, search, filter pills, deal cards, book detail layouts, buttons, and sidebar panels.',
        'Developed and extended full-stack web features using React, Ruby on Rails, and PostgreSQL.',
        'Engineered dynamic mass-marketing email templates powered by a Clojure templating system and internal REST APIs.',
      ],
      stack: ['React', 'Ruby on Rails', 'PostgreSQL', 'Clojure', 'REST APIs', 'WCAG'],
      hero: {
        src: BookBubHomeImg,
        alt: 'BookBub home page with a navigation header, three featured deal collections, category filter pills, and a wishlist sidebar.',
      },
      gallery: [
        {
          src: BookBubDealsImg,
          alt: 'Grid of discounted book deal cards with covers, titles, authors, genres, and prices, beside wishlist and followed-author panels.',
          caption: 'Deal cards in a responsive grid, alongside the wishlist and "My Authors" sidebar panels.',
        },
        {
          src: BookBubBookPageImg,
          alt: 'A book detail page showing the cover, title, authors, star rating, description, a deal price card, and wishlist, review, and share actions.',
          caption: 'Book page: cover, ratings, description, deal pricing, and wishlist, review, and share actions.',
        },
        {
          src: BookBubEmailImg,
          alt: 'A BookBub deal email featuring Black Leopard, Red Wolf by Marlon James, with a description, a personalized "Because you\'re interested in Fantasy" note, a $1.99 price, and an Amazon button.',
          caption: 'Personalized deal email built with the Clojure templating system.',
        },
      ],
      links: [{ to: 'https://www.bookbub.com', text: 'Visit BookBub', icon: 'fa-globe' }],
      note: {
        icon: 'fa-info-circle',
        text: "Screenshots are from the live BookBub site. I'm happy to talk through how the component library was built.",
      },
    },
  },
].map((study) => ({
  ...study,
  page: CaseStudy,
  caseStudy: { ...study.caseStudy, title: study.title, year: study.year, image: study.image },
}));

export default caseStudies;
