import type { Project, SiteImage } from "./types";

/** Shorthand for an image in /public/projects. */
const image = (path: string, alt: string, width: number, height: number): SiteImage => ({
  src: `/projects/${path}`,
  alt,
  width,
  height,
});

/** Adds a video from /public/videos to an image. Use it in a gallery, where the image becomes the poster. */
const withVideo = (poster: SiteImage, file: string): SiteImage => ({ ...poster, video: `/videos/${file}` });

const paz = {
  logo: image("paz/logo.jpg", "Paz Studio logo, white script on olive green", 480, 480),
  profile: image("paz/instagram-profile.jpg", "Paz Studio Instagram profile showing 290 followers", 525, 987),
  insights: image("paz/insights.jpg", "Instagram insights showing 247,356 views in 30 days", 538, 856),
};
const kdp = {
  listing: image("kdp/listing.jpg", "Bookstore listing for the journal Made of Many Things", 950, 565),
  cover: image("kdp/book-cover.jpg", "Book cover of Made of Many Things by Paz Studio", 236, 366),
  shelf: image("kdp/bookshelf.jpg", "Publishing dashboard with the paperback marked live", 836, 482),
};
const yearbook = {
  ads: image("yearbook/ads.jpg", "Yearbook advertisement announcement with an open book", 1024, 514),
  volunteers: image("yearbook/call-for-volunteers.jpg", "Call for volunteers poster on a cork board", 442, 442),
  bridge: image("yearbook/project-bridge.jpg", "Project Bridge launch poster with colourful lettering", 900, 900),
  school: image("yearbook/back-to-school.jpg", "Back to school essentials poster on a calendar", 442, 442),
  heroes: image("yearbook/heroes-day.jpg", "National Heroes Day poster in sepia", 369, 448),
  personal: image("yearbook/line-personal.jpg", "Sample personal advertisement spread in the yearbook", 615, 579),
  classAd: image("yearbook/line-class.jpg", "Sample class advertisement spread in the yearbook", 615, 579),
  luck: image("yearbook/best-of-luck.jpg", "Best of luck, crimsons! illustrated greeting", 672, 376),
  voice: image("yearbook/what-wakes-a-voice.jpg", "Poster for the documentary What Wakes a Voice", 820, 546),
};
const reels = {
  dress: image("reels/halter-dress.jpg", "Reel cover with a burgundy halter dress on a mannequin", 450, 836),
  skirt: image("reels/black-skirt.jpg", "Reel cover with a pleated halter top and black skirt", 450, 836),
  shirt: image("reels/shirt.jpg", "Reel cover with an olive shirt on a mannequin", 450, 836),
  blue: image("reels/blue-top.jpg", "Reel cover with a blue halter top by a window", 450, 836),
  shoes: image("reels/mary-janes.jpg", "Reel cover with tan leather shoes on a rug", 450, 836),
};
const social = {
  grid: image("social/tiktok-grid.jpg", "Grid of twelve TikTok posts with view counts up to 1.8 million", 690, 690),
  one: image("social/tiktok-post-1.jpg", "TikTok analytics for a post with 94,655 views", 503, 540),
  two: image("social/tiktok-post-2.jpg", "TikTok analytics for a post with 43,170 views", 503, 540),
  three: image("social/tiktok-post-3.jpg", "TikTok analytics for a post with 172,904 views", 503, 540),
  facebook: image("social/facebook-post.jpg", "Facebook post details with 191,547 views", 375, 710),
};
const lipstick = image("lipstick/solis-lipstick.jpg", "Terracotta lipstick on a stone plinth", 720, 1280);
const presello = image("presello/vertical-clip.jpg", "Vertical clip of a presenter arranging cushions on a sofa", 720, 1280);
const walk = image("fashion-walk/walk-with-dog.jpg", "AI-generated model in a long coat walking a white dog", 720, 1280);
const bag = {
  street: image("handbag/street-shot.jpg", "AI-generated model carrying the bag through a city street", 615, 1101),
  close: image("handbag/close-up.jpg", "Close-up of the black and tan bag in warm light", 615, 1101),
  model: image("handbag/input-model.jpg", "Studio reference photo of the model in a white tee", 538, 720),
  product: image("handbag/input-bag.jpg", "Product photo of the black and tan bag", 384, 384),
};
const track = {
  shot: image("track/action-shot.jpg", "AI-generated runner sprinting on a red track", 615, 1101),
  cap: image("track/cap.png", "Red baseball cap", 360, 360),
  tee: image("track/tee.png", "White fitted tee", 264, 305),
  skirt: image("track/skirt.png", "Red pleated tennis skirt", 339, 204),
};
const looks = {
  satin: image("brand-models/satin-look.jpg", "AI-generated model in a brown satin dress", 717, 960),
  tweed: image("brand-models/tweed-look.jpg", "AI-generated model in a cream shirt and tweed skirt", 717, 960),
};
const realistic = {
  portrait: image("realistic-model/portrait.jpg", "AI-generated portrait of a laughing woman with curly hair", 615, 1101),
  close: image("realistic-model/close-up.jpg", "Close-up of the same AI-generated portrait", 717, 960),
};
const carousels = {
  lazy: image("carousels/not-lazy.webp", "You’re not lazy, you might just be emotionally exhausted: clothes piled on a chair", 1600, 2000),
  reason: image("carousels/no-reason.webp", "You don’t need a reason to feel tired: an orange cat asleep on a blue cushion", 1600, 2000),
  draining: image("carousels/draining.webp", "Things you don’t realize are draining your emotional energy: a jar leaking golden liquid", 1600, 2000),
  carrying: image("carousels/carrying-too-much.webp", "Signs you’ve been carrying too much for too long: a shelf bending under books and bags", 1080, 1350),
  overwhelmed: image("carousels/overwhelmed.webp", "Maybe you’re not losing motivation, maybe you’re overwhelmed: a paper boat facing a big wave", 1080, 1350),
};
const youtube = image("youtube/frame.jpg", "Frame from the video: a sad cartoon character on pink", 1280, 720);
const seminar = image("org-videos/seminar.jpg", "Banner for the seminar Mastering the Art of Yearbook Creation", 1280, 720);
const vinta = image("org-videos/vinta.jpg", "Title frame of the organization promotional video VINTA", 1280, 720);
const yearbookPromo = image("org-videos/yearbook-promo.jpg", "Yearbook promotion video: a student with headphones holding a yearbook", 1280, 720);

/** Order here is the order on the site. */
export const projects: Project[] = [
  {
    slug: "paz-studio",
    title: "Paz Studio",
    category: "Branding",
    year: "2026",
    description: "Logo, visuals and Instagram growth for a reflection stationery brand.",
    role: "Brand identity, content creation and account management",
    tools: ["Adobe Photoshop", "Canva", "Google Flow"],
    cover: { layout: "phones", background: "#54604a", images: [paz.profile, paz.insights] },
    overview:
      "Paz is a reflection stationery brand made for people who feel deeply. It creates journals, cards and creative tools that give thoughts a softer place to land.",
    background:
      "The brand started from zero, so it needed a logo, a visual language and a reason for people to follow along.",
    process: [
      "Designed the script logo in Photoshop and set it on a quiet olive green.",
      "Created the visual resources and content in Canva and Google Flow.",
      "Published handwritten journal pages as reels and posts, and followed what people responded to.",
    ],
    challenges: [
      {
        challenge: "A new account has no audience to carry the first posts.",
        solution: "Reels did the reaching: 96.2% of views came from people who did not follow the account yet.",
      },
    ],
    results: [
      { value: "290", label: "followers in two weeks" },
      { value: "247K", label: "views in 30 days" },
      { value: "40.6K", label: "interactions" },
    ],
    gallery: [paz.logo, paz.insights, paz.profile],
    liveUrl: "https://www.instagram.com/pazestudioph/",
    liveLabel: "Visit on Instagram",
  },
  {
    slug: "yearbook-campaign",
    title: "Yearbook Campaign",
    category: "Graphics",
    year: "2025–26",
    description: "Publication materials that bring awareness, participation and sales to a student yearbook.",
    role: "Graphic design",
    tools: ["Adobe Photoshop", "Canva"],
    cover: { layout: "spread", background: "#e4d9d2", images: [yearbook.volunteers, yearbook.ads, yearbook.bridge] },
    overview:
      "Creative promotional materials designed for yearbook campaigns, featuring engaging layouts, cohesive branding and student-focused visuals.",
    background:
      "The campaign had to increase awareness, participation and sales, across everything from holiday greetings to advertisement packages.",
    process: [
      "Built each poster around one idea students recognise, such as a calendar page or a cork board.",
      "Kept the marks and layouts consistent, so separate posts read as one campaign.",
      "Mocked up sample spreads to show what a personal or class advertisement looks like in print.",
    ],
    challenges: [
      {
        challenge: "Advertisement space in a book is hard to picture before it is printed.",
        solution: "Open-book mockups show finished personal and class pages, so students can see what they are buying.",
      },
    ],
    gallery: [yearbook.ads, yearbook.bridge, yearbook.voice, yearbook.volunteers, yearbook.personal, yearbook.heroes, yearbook.classAd, yearbook.school, yearbook.luck],
    liveUrl: "https://www.tiktok.com/@thenewblazer.wmsu",
    liveLabel: "The New Blazer on TikTok",
  },
  {
    slug: "solis-lipstick",
    title: "AI Lipstick Product Mockup",
    category: "AI Visuals",
    year: null,
    description: "A luxury beauty ad made from prompt to final cut, with no physical production.",
    role: "AI visual production and video editing",
    tools: ["ChatGPT", "Google Labs", "CapCut", "Claude"],
    cover: { layout: "full", background: "#cbb9aa", images: [lipstick], position: "50% 20%" },
    overview:
      "A digital lipstick product mockup created with an AI-assisted workflow, from prompt creation to video output.",
    background:
      "The aim was a realistic cosmetic advertisement without a studio, a camera or a physical product.",
    process: [
      "Used ChatGPT to write structured prompts for product design, lighting and commercial aesthetics.",
      "Generated high-detail visuals that focus on packaging, texture and studio-style lighting.",
      "Animated the images in Google Labs with slow zooms, rotations and macro reveals.",
      "Edited the clips into short, structured sequences that mimic a luxury beauty ad.",
    ],
    challenges: [
      {
        challenge: "Still images alone do not feel like a commercial.",
        solution: "Image-to-video simulated cinematic product shots, then the edit gave them the pace of an ad.",
      },
    ],
    gallery: [withVideo(lipstick, "solis-lipstick.mp4")],
  },
  {
    slug: "carousels",
    title: "Carousels",
    category: "Graphics",
    year: null,
    description: "Instagram carousel covers that pair one short message with one simple illustration.",
    role: "Graphic design",
    tools: ["Canva", "Claude"],
    cover: { layout: "spread", background: "#d9dde3", images: [carousels.reason, carousels.overwhelmed, carousels.lazy] },
    overview:
      "Five Instagram carousel covers about feeling tired, drained and overwhelmed. Each one pairs a short message with a simple illustration.",
    challenges: [],
    gallery: [carousels.lazy, carousels.reason, carousels.draining, carousels.carrying, carousels.overwhelmed],
    carousel: true,
  },
  {
    slug: "track-showcase",
    title: "Product Showcase Shot",
    category: "AI Visuals",
    year: null,
    description: "Four product photos turned into one action shot on the track.",
    role: "AI image direction",
    tools: ["ChatGPT", "Claude", "Google Labs"],
    cover: { layout: "full", background: "#a63a2a", images: [track.shot], position: "50% 30%" },
    overview:
      "An AI-generated action shot that highlights the product in motion, so viewers see the fit, movement and overall look in an active setting.",
    background:
      "The starting point was a set of separate product photos: a cap, a tee, a skirt and a pair of shoes.",
    process: [
      "Collected clean product photos to use as references.",
      "Directed a sprinting pose and a track setting that suit the products.",
      "Generated a final image that emphasises comfort, performance and style.",
    ],
    challenges: [
      {
        challenge: "Flat product photos cannot show how clothing moves.",
        solution: "Placing every item on one running model shows fit and movement in a single frame.",
      },
    ],
    gallery: [track.shot, track.cap, track.skirt, track.tee],
  },
  {
    slug: "social-growth",
    title: "Facebook & TikTok Growth",
    category: "Social Media",
    year: "2025–26",
    description: "Consistent posting, strong hooks and high-quality visuals, measured post by post.",
    role: "Content strategy, copywriting and posting",
    tools: ["TikTok", "Facebook"],
    cover: { layout: "phones", background: "#cfd6dc", images: [social.facebook, social.three, social.grid] },
    overview:
      "Consistent posting, paired with catchy, attention-grabbing copy and high-quality visuals, is the core system behind sustained audience growth and engagement.",
    background:
      "Regular uploads help establish brand reliability and visibility, while strong hooks and compelling wording improve click-through and retention.",
    process: [
      "Posted on a steady schedule to build recognition with the audience and the algorithm.",
      "Opened each post with a clear hook, supported by relevant hashtags.",
      "On TikTok, paired the visuals with trending music to help discovery.",
      "Read the analytics for each post to learn what to repeat.",
    ],
    challenges: [
      {
        challenge: "One good post does not build an audience by itself.",
        solution: "A repeatable system of schedule, hook and visual quality builds recognition and trust over time.",
      },
    ],
    results: [
      { value: "1.7M", label: "views on one Facebook post" },
      { value: "172.9K", label: "views on one TikTok post" },
      { value: "328", label: "net follows from one Facebook post" },
    ],
    gallery: [social.grid, social.three, social.one, social.two, social.facebook],
  },
  {
    slug: "made-of-many-things",
    title: "Made of Many Things",
    category: "Branding",
    year: "2026",
    description: "Cover, interior and listing for a 60-day guided journal on Amazon KDP.",
    role: "Book design, publishing and promotion",
    tools: ["Canva", "Adobe Photoshop", "Adobe InDesign"],
    cover: { layout: "browser", background: "#dcd8d0", images: [kdp.listing, kdp.cover] },
    overview:
      "One of the Amazon KDP accounts I manage. I handle the entire publishing process, from designing the cover and formatting the interior to publishing the book.",
    background:
      "Made of Many Things is a 60-day guided journal by Paz Studio for people with many interests who feel scattered or pressured to choose only one path.",
    process: [
      "Designed the book cover and formatted the interior.",
      "Prepared and optimised the title, description, keywords and categories.",
      "Uploaded and published the book, and checked that every listing detail is accurate.",
      "Created promotional content for the connected Instagram account.",
    ],
    challenges: [
      {
        challenge: "A self-published book has to look right in print and also be easy to find.",
        solution: "Design and metadata were handled together, so the cover, the description and the keywords support each other.",
      },
    ],
    gallery: [kdp.listing, kdp.cover, kdp.shelf],
  },
  {
    slug: "handbag-model-shots",
    title: "Handbag Model Shots",
    category: "AI Visuals",
    year: null,
    description: "A studio product photo placed in a warm, realistic street scene.",
    role: "AI image direction",
    tools: ["ChatGPT", "Claude", "Google Labs"],
    cover: { layout: "spread", background: "#d9b98c", images: [bag.product, bag.street, bag.close] },
    overview:
      "An AI-generated model visual that shows the product’s scale, fit and overall appearance in a realistic lifestyle setting.",
    background:
      "Customers find it easier to judge a product when they see it used or worn, not only photographed on its own.",
    process: [
      "Started from two references: a model photo and a product photo.",
      "Combined them in a lifestyle scene with golden, natural light.",
      "Produced a wide shot for scale and a close-up for detail.",
    ],
    challenges: [
      {
        challenge: "A product photo on its own does not show how large a bag is.",
        solution: "Showing it on a model gives an immediate sense of scale and fit.",
      },
    ],
    gallery: [bag.street, bag.close, bag.model, bag.product],
  },
  {
    slug: "fashion-walk",
    title: "Lifestyle Fashion Walk",
    category: "AI Visuals",
    year: null,
    description: "A cinematic walk with a dog, created without a photoshoot.",
    role: "Prompt engineering and AI visual production",
    tools: ["ChatGPT", "Google Labs", "CapCut", "Claude"],
    cover: { layout: "full", background: "#b9b2a6", images: [walk], position: "50% 22%" },
    overview:
      "An AI-generated lifestyle fashion visual featuring a realistic model walking with a dog in an outdoor setting.",
    background:
      "The objective was a visually authentic lifestyle advertisement without traditional photography or physical production.",
    process: [
      "Used prompt engineering to define the model’s appearance, wardrobe, environment and camera angles.",
      "Generated visuals with realistic textures, soft lighting and dynamic motion.",
      "Shaped the result for social campaigns, digital ads and brand marketing.",
    ],
    challenges: [
      {
        challenge: "Generated people can look staged.",
        solution: "Natural movement, soft light and an everyday setting keep the scene believable.",
      },
    ],
    gallery: [withVideo(walk, "fashion-walk.mp4")],
  },
  {
    slug: "product-reels",
    title: "Product Reels",
    category: "Video",
    year: null,
    description: "Vertical fashion reels with sunlit sets and hand-set titles.",
    role: "Content creation",
    tools: [],
    cover: { layout: "phones", background: "#b7a78f", images: [reels.dress, reels.skirt, reels.blue] },
    overview: "A set of short vertical videos that present clothing and shoes for social media.",
    background: "Each reel puts one product in the frame, so it is clear at a glance what is being shown.",
    process: [
      "Set each piece in the same calm, sunlit room.",
      "Added a short title over the opening frame.",
      "Kept the format vertical for reels.",
    ],
    challenges: [
      {
        challenge: "Different products can make a feed look scattered.",
        solution: "The same light, props and framing tie the reels together.",
      },
    ],
    gallery: [
      withVideo(reels.dress, "halter-dress.mp4"),
      withVideo(reels.skirt, "black-skirt.mp4"),
      withVideo(reels.blue, "blue-top.mp4"),
      withVideo(reels.shirt, "shirt.mp4"),
      withVideo(reels.shoes, "mary-janes.mp4"),
    ],
  },
  {
    slug: "brand-models",
    title: "AI Models for a Clothing Brand",
    category: "AI Visuals",
    year: null,
    description: "Consistent studio looks for apparel, with no store or photoshoot needed.",
    role: "AI character creation and image direction",
    tools: ["Gemini", "ChatGPT", "Claude", "Canva", "Google Labs"],
    cover: { layout: "spread", background: "#e9e7e4", images: [looks.satin, looks.tweed] },
    overview:
      "AI-generated models that showcase clothing products in a realistic and engaging way.",
    background:
      "The brand needed to present its apparel without a physical store or real photoshoots.",
    process: [
      "Created a model character that can return across the brand’s visuals.",
      "Styled complete looks around the clothing.",
      "Kept the pose, light and background consistent from image to image.",
    ],
    challenges: [
      {
        challenge: "Customers cannot try on clothes they only see online.",
        solution: "Full-length looks help them visualise fit, style and the overall look.",
      },
    ],
    gallery: [looks.satin, looks.tweed],
  },
  {
    slug: "youtube-video",
    title: "AI-Assisted YouTube Video",
    category: "Video",
    year: null,
    description: "Script, voice, visuals and edit for a long-form video.",
    role: "Scripting, production and editing",
    tools: ["ChatGPT", "Google Labs", "ElevenLabs", "Canva", "CapCut"],
    cover: { layout: "full", background: "#d3aaa8", images: [youtube] },
    overview: "A YouTube video produced from start to finish with an AI-assisted creative workflow.",
    background: "The format had to work as one cohesive long-form video, optimised for retention and engagement.",
    process: [
      "Scripted the hooks, pacing and narrative flow with ChatGPT.",
      "Created visuals and clips with image-to-video tools to support the storyline.",
      "Generated and enhanced the voiceover, visuals and transitions, then assembled the final edit.",
    ],
    challenges: [
      {
        challenge: "A long video loses viewers when the pace drops.",
        solution: "The hooks and pacing were planned in the script, before any visuals were made.",
      },
    ],
    gallery: [withVideo(youtube, "youtube.mp4")],
  },
  {
    slug: "realistic-model",
    title: "Realistic Model Shot",
    category: "AI Visuals",
    year: null,
    description: "A lifelike AI portrait with natural skin, light and expression.",
    role: "AI character creation",
    tools: ["Gemini", "ChatGPT", "Claude", "Google Labs"],
    cover: { layout: "full", background: "#d8d2cc", images: [realistic.portrait], position: "50% 38%" },
    overview:
      "An AI-generated visual with a realistic model presentation, created to showcase how a product naturally fits and appears when worn.",
    background: "It helps customers visualise style, proportions and overall look in a lifelike setting.",
    process: [
      "Defined the character’s features and expression.",
      "Aimed for natural skin, hair and light rather than a retouched look.",
      "Produced a portrait and a close-up of the same character.",
    ],
    challenges: [
      {
        challenge: "Close-ups reveal anything that looks artificial.",
        solution: "Natural texture and an open expression keep the portrait believable at close range.",
      },
    ],
    gallery: [realistic.portrait, realistic.close],
  },
  {
    slug: "presello-short-form",
    title: "Luxury Home Tour, Cut Short",
    category: "Video",
    year: null,
    description: "A long Presello property tour reshaped into vertical clips.",
    role: "Short-form editing",
    tools: ["OpusClip"],
    cover: { layout: "phones", background: "#bdb4c2", images: [presello] },
    overview:
      "Short-form real estate content adapted from a Presello luxury home tour with an AI-assisted editing workflow.",
    background:
      "The original long-form footage showed high-end interiors, modern architecture and luxury amenities. The goal was engaging vertical video for TikTok, Instagram Reels and YouTube Shorts.",
    process: [
      "Used OpusClip to analyse the full video and find the most engaging moments.",
      "Restructured the footage with tighter pacing and dynamic captions.",
      "Refined the transitions, the sequence flow and the overall presentation.",
    ],
    challenges: [
      {
        challenge: "Faster cuts can make premium footage feel cheap.",
        solution: "Careful transitions and sequence flow kept the luxurious atmosphere of the original.",
      },
    ],
    gallery: [withVideo(presello, "presello.mp4")],
  },
  {
    slug: "organization-videos",
    title: "Organization & Event Videos",
    category: "Video",
    year: "2025",
    description: "Promotional, seminar and yearbook videos for an organization.",
    role: "Video editing",
    tools: ["Canva", "CapCut"],
    cover: { layout: "full", background: "#8e97c9", images: [seminar] },
    overview:
      "Three videos: an organization promotional video, coverage of a seminar and workshop, and a yearbook promotion.",
    background: "The seminar, Project Blazer: Mastering the Art of Yearbook Creation, was one of the events covered.",
    process: ["Produced all three videos with Canva and CapCut."],
    challenges: [],
    gallery: [withVideo(vinta, "org-promo.mp4"), withVideo(seminar, "seminar.mp4"), withVideo(yearbookPromo, "yearbook-promo.mp4")],
  },
];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);

export const getNextProject = (slug: string) => {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
};

/** The previews that circle the hero headline. */
export interface FloatingPreview {
  slug: string;
  image: SiteImage;
  frame: "plain" | "phone" | "browser";
  /** Width in pixels on a large screen. */
  width: number;
  rotation: number;
  /** How strongly it follows the pointer, from 0 to 1. */
  depth: number;
}

export const floatingPreviews: FloatingPreview[] = [
  { slug: "paz-studio", image: paz.profile, frame: "phone", width: 104, rotation: -7, depth: 0.9 },
  { slug: "made-of-many-things", image: kdp.listing, frame: "browser", width: 208, rotation: 5, depth: 0.5 },
  { slug: "solis-lipstick", image: lipstick, frame: "plain", width: 122, rotation: -4, depth: 0.7 },
  { slug: "yearbook-campaign", image: yearbook.ads, frame: "plain", width: 210, rotation: 6, depth: 0.4 },
  { slug: "product-reels", image: reels.dress, frame: "phone", width: 102, rotation: 8, depth: 1 },
  { slug: "social-growth", image: social.grid, frame: "plain", width: 162, rotation: -6, depth: 0.6 },
  { slug: "track-showcase", image: track.shot, frame: "plain", width: 124, rotation: 7, depth: 0.8 },
  { slug: "yearbook-campaign", image: yearbook.bridge, frame: "plain", width: 150, rotation: -8, depth: 0.5 },
  { slug: "social-growth", image: social.three, frame: "browser", width: 156, rotation: 4, depth: 0.7 },
  { slug: "paz-studio", image: paz.logo, frame: "plain", width: 136, rotation: -5, depth: 0.9 },
];
