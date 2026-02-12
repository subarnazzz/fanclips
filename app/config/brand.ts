export const brandConfig = {
    name: "fanclips",
    domain: "https://fanclips.online",
    logo: "/logo.jpg.jpg",
    favicon: "/logo.jpg.jpg",
    establishedYear: 2025,
    navbar: {
        links: [],
        actions: [
            { label: "REQUEST ACCESS", href: "#waitlist", variant: "primary" },
        ],
    },
    hero: {
        title: "AI-Powered Sports Highlights",
        subtitle: "Fanclips turns live broadcasts into ready-to-publish highlights that reach fans on the platforms they love.",
        cta: "Request Access",
        video: "/hero.mp4",
    },
    introduction: {
        label: "INTRODUCTION",
        text: "Fanclips identifies key moments in real-time, intelligently reframes to different formats, and posts them directly to social media.",
    },
    howItWorks: {
        title: "How It Works",
        description: "We ingest live game broadcasts, find highlight-worthy moments during the game, and create full highlight packages. Your team has full control over the highlights; choose which moments, players, and shots to prioritize.",
        images: [
            { src: "/frame1.jpg", label: "GOALS" },
            { src: "/frame2.jpg", label: "GOALS" },
            { src: "/frame3.jpg", label: "GOALS" },
            { src: "/frame4.jpg", label: "VIRAL MOMENTS" },
            { src: "/frame5.jpg", label: "VIRAL MOMENTS" },
            { src: "/frame6.jpg", label: "VIRAL MOMENTS" },
            { src: "/frame7.jpg", label: "DEFENSIVE PLAYS" },
            { src: "/frame8.jpg", label: "DEFENSIVE PLAYS" },
            { src: "/frame9.jpg", label: "DEFENSIVE PLAYS" },
        ],
    },
    reframing: {
        title: "The best social media reframing yet",
        items: [
            { src: "/frame7.jpg", ratio: "16:9" },
            { src: "/frame8.jpg", ratio: "1:1" },
            { src: "/frame9.jpg", ratio: "9:16" },
            { src: "/frame3.jpg", ratio: "9:16" },
            { src: "/frame2.jpg", ratio: "1:1" },
        ],
    },
    comparison: {
        title: "Reach your younger fans where they are",
        items: [
            { label: "FANCLIPS", value: "3.7X MORE VIEWS", percentage: 100, color: "bg-green-500" },
            { label: "GENERIC EDITING", value: "", percentage: 40, color: "bg-black" },
        ],
    },
    production: {
        title: "Built for Production",
        features: [
            {
                title: "Zero Metadata",
                description: "No game logs, play-by-play data, or tags required. Our AI works directly from broadcast footage.",
            },
            {
                title: "Unmatched Speed",
                description: "Transform your broadcast footage into social media post in minutes.",
            },
            {
                title: "World-Class Technology",
                description: "Built using state-of-the-art computer vision models optimized for real-time sports analysis.",
            },
        ],
    },
    waitlist: {
        title: "Request Access",
        subtitle: "Join the future of automated sports production.",
        successMessage: "Thanks for your interest. Our team will get back to you shortly.",
    },
    footer: {
        links: [
            { label: "Privacy Policy", href: "/privacy" },
            { label: "Terms of Service", href: "/terms" },
        ],
    },
};
