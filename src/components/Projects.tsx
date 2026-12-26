"use client";

import { useState, useRef, useEffect, useLayoutEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import JoinTestDialog, { type ClosedTesting } from "./JoinTestDialog";
import { tutorials, type TutorialCard } from "./blog/tutorials";

declare global {
  interface Window {
    Swal: {
      fire: (options: Record<string, unknown>) => void;
      close: () => void;
    };
  }
}

interface ProjectCard {
  title: string;
  image: string;
  video?: string;
  themeColor?: string;
  inProgress?: boolean;
  appStore?: string;
  appStoreComingSoon?: boolean;
  appStoreDisabled?: boolean;
  playStore?: string;
  playStoreComingSoon?: boolean;
  closedTesting?: ClosedTesting;
  github?: string;
  githubOptions?: {
    front: { owner: string; projectId: string };
    back: { owner: string; projectId: string };
  };
  websiteLink?: string;
  adminLink?: string;
  detailsId?: string;
}

const projects: ProjectCard[] = [
  {
    title: "Nouba Plus",
    image: "/noubaplus.png",
    playStore: "https://play.google.com/store/apps/details?id=com.noubaplus.app",
    appStoreComingSoon: true,
    websiteLink: "https://noubaplus.com/",
  },
  {
    title: "XP Academy",
    image: "/academy/cover.png",
    websiteLink: "https://academy.houssameddine.dev",
    playStoreComingSoon: true,
    appStoreComingSoon: true,
  },
  {
    title: "massalah (مسلة)",
    image: "/مسلة.png",
    appStore:
      "https://apps.apple.com/us/app/%D9%85%D8%B3%D9%84%D8%A9/id6753812374",
    playStore:
      "https://play.google.com/store/apps/details?id=com.endpointsoft.massalah",
  },
  {
    title: "massalah Provider (مسلة مقدم الخدمة)",
    image: "/مسلة.png",
    appStore: "https://apps.apple.com/us/app/مسلة-مقدم-الخدمة/id6753877345",
    playStore:
      "https://play.google.com/store/apps/details?id=com.endpointsoft.masallah_provider",
  },
  {
    title: "Feedback",
    image: "/Feedback.png",
    websiteLink: "https://endpointsoft.com/feedback/",
  },
  {
    title: "Courassy",
    image: "/courassy3.png",
    video: "https://www.youtube.com/watch?v=12x8usvaSaw",
    themeColor: "rgb(201, 145, 92)",
    playStore: "https://play.google.com/store/apps/details?id=com.courassy.app",
    websiteLink: "https://courassy.com/",
  },
  {
    title: "Siftni (Passenger & Driver)",
    image: "/siftni/cover.png",
    playStore:
      "https://play.google.com/store/apps/details?id=app.siftni.passenger",
    closedTesting: {
      groupUrl: "https://groups.google.com/g/siftni",
      video: "/siftni/join-test.mp4",
      poster: "/siftni/join-test-poster.jpg",
      apps: [
        {
          name: "Siftni · Passenger",
          playStore:
            "https://play.google.com/store/apps/details?id=app.siftni.passenger",
        },
        {
          name: "Siftni Driver · Driver",
          playStore:
            "https://play.google.com/store/apps/details?id=app.siftni.driver",
        },
      ],
    },
    appStoreComingSoon: true,
    websiteLink: "https://siftni.houssameddine.dev",
    adminLink: "https://siftni-admin.houssameddine.dev",
  },
  {
    title: "Rapidoo",
    image: "/rapidoo/cover.png",
    playStore: "https://play.google.com/store/apps/details?id=com.rapidoo.app",
    closedTesting: {
      groupUrl: "https://groups.google.com/g/rapidoo",
      video: "/rapidoo/join-test.mp4",
      poster: "/rapidoo/join-test-poster.jpg",
    },
    appStoreComingSoon: true,
  },
  {
    title: "NavMarket",
    image: "/naviguih.png",
    video: "/pub/navMarket2.mp4",
    themeColor: "rgb(246, 133, 31)",
    appStore:
      "https://apps.apple.com/hk/app/naviguih/id6739255560?l=en-GB&platform=iphone",
    playStore: "https://play.google.com/store/apps/details?id=com.naviguih.app",
  },
  {
    title: "NavFood",
    image: "/navfood.png",
    video: "/pub/navFood.mp4",
    themeColor: "rgb(211, 33, 41)",
    appStore:
      "https://apps.apple.com/dz/app/navfood/id6742744572?platform=iphone",
    playStore:
      "https://play.google.com/store/apps/details?id=com.sarlkig.navfood",
  },
  {
    title: "NavDelivery",
    image: "/navdelivery.png",
    video: "/pub/navDelivery.mp4",
    themeColor: "rgb(0, 206, 181)",
    appStore:
      "https://apps.apple.com/dz/app/navdelivery/id6745877102?platform=iphone",
    playStore:
      "https://play.google.com/store/apps/details?id=com.sarlkig.navFoodDelivery",
  },
  {
    title: "NavRestaurant",
    image: "/navRestaurant.png",
    video: "/pub/navRestaurant.mp4",
    themeColor: "rgb(93, 12, 102)",
    appStore: "https://apps.apple.com/us/app/navrestaurant/id6751362901",
    playStore:
      "https://play.google.com/store/apps/details?id=com.sarlkig.NavRestaurant",
  },
  {
    title: "Dalil Umrah App",
    image: "/umrah-client/cover.png",
    playStore:
      "https://play.google.com/store/apps/details?id=com.dalilumrah.app",
    appStore: "https://apps.apple.com/dz/app/dalil-umrah/id6827456246",
    websiteLink: "https://dalilumrah.com/ar",
  },
  {
    title: "Naqlax",
    image: "/naqlax/cover-user.jpg",
    playStore: "https://play.google.com/store/apps/details?id=com.naqlax.client",
    appStoreDisabled: true,
    detailsId: "naqlax-app",
  },
  {
    title: "Naqlax Driver",
    image: "/naqlax/cover-driver.jpg",
    playStore: "https://play.google.com/store/apps/details?id=com.naqlax.driver",
    appStoreDisabled: true,
  },
  {
    title: "Swardi (صواردي)",
    image: "/swardi/cover.png",
    playStore:
      "https://play.google.com/store/apps/details?id=com.houssameddineguechi.swardi",
    closedTesting: {
      groupUrl: "https://groups.google.com/g/swardi",
      video: "/swardi/join-test.mp4",
      poster: "/swardi/join-test-poster.jpg",
      optInStep: true,
    },
    appStoreComingSoon: true,
    websiteLink: "https://swardi.houssameddine.dev",
  },
  {
    title: "Ajr",
    image: "/ADKAR0.png",
    playStore: "https://play.google.com/store/apps/details?id=com.ajr.app",
    websiteLink: "https://ajr-flutter.netlify.app/",
    detailsId: "ajr-app",
  },
  {
    title: "Creno Dz",
    image: "/creno.png",
    githubOptions: {
      front: { owner: "alaeddinovv", projectId: "PFEprojet" },
      back: { owner: "h0996g", projectId: "creno" },
    },
    detailsId: "creno-app",
  },
  {
    title: "FiqhPath",
    image: "/mosque.jpg",
    githubOptions: {
      front: { owner: "h0996g", projectId: "mosqueFlutter" },
      back: { owner: "h0996g", projectId: "mosqueNode" },
    },
    detailsId: "fiqhpath-app",
  },
  {
    title: "Responsive Design",
    image: "/responsive.jpg",
    github: "https://github.com/h0996g/figma",
    detailsId: "responsive-design-showcase",
  },
];

function showGitHubOptions(
  front: { owner: string; projectId: string },
  back: { owner: string; projectId: string },
) {
  if (typeof window !== "undefined" && window.Swal) {
    window.Swal.fire({
      title: "Select Repository",
      html: `
        <p class="swal-text">Choose which part of the project you'd like to view:</p>
        <div class="swal-button-container">
          <button id="frontend-btn" class="swal-button">Frontend</button>
          <button id="backend-btn" class="swal-button">Backend</button>
        </div>
      `,
      showConfirmButton: false,
      showCloseButton: true,
      background: "#f8f9fa",
      customClass: {
        popup: "swal-popup",
        title: "swal-title",
        closeButton: "swal-close-button",
      },
      didOpen: () => {
        document
          .getElementById("frontend-btn")
          ?.addEventListener("click", () => {
            window.open(`https://github.com/${front.owner}/${front.projectId}`);
            window.Swal.close();
          });
        document
          .getElementById("backend-btn")
          ?.addEventListener("click", () => {
            window.open(`https://github.com/${back.owner}/${back.projectId}`);
            window.Swal.close();
          });
      },
    });
  }
}

function getYouTubeId(url: string) {
  return url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{11})/)?.[1];
}

function VideoDialog({
  src,
  title,
  themeColor,
  onClose,
}: {
  src: string;
  title: string;
  themeColor: string;
  onClose: () => void;
}) {
  const dialogVideoRef = useRef<HTMLVideoElement>(null);
  const youtubeId = getYouTubeId(src);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop with theme color tint */}
      <div
        className="absolute inset-0 backdrop-blur-md"
        style={{
          backgroundColor: `color-mix(in srgb, ${themeColor} 25%, black 75%)`,
        }}
      />

      {/* Modal */}
      <div
        className="relative z-10 w-full max-w-3xl rounded-2xl overflow-hidden shadow-2xl"
        style={{
          boxShadow: `0 0 60px 0 color-mix(in srgb, ${themeColor} 40%, transparent)`,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header bar */}
        <div
          className="flex items-center justify-between px-5 py-3"
          style={{ backgroundColor: themeColor }}
        >
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-60"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white/80"></span>
            </span>
            <i className="fas fa-clapperboard text-white text-sm"></i>
            <span className="text-white text-sm font-bold tracking-widest uppercase">
              Promo · {title}
            </span>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors duration-200 cursor-pointer border-0"
            aria-label="Close"
          >
            <i className="fas fa-times text-sm"></i>
          </button>
        </div>

        {/* Video */}
        <div className="bg-black aspect-video">
          {youtubeId ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
              title={title}
              className="w-full h-full border-0"
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          ) : (
            <video
              ref={dialogVideoRef}
              src={src}
              className="w-full h-full object-contain"
              autoPlay
              playsInline
              controls
              onEnded={onClose}
            />
          )}
        </div>

        {/* Bottom accent bar */}
        <div className="h-1" style={{ backgroundColor: themeColor }} />
      </div>
    </div>
  );
}

function ProjectCardComponent({ project }: { project: ProjectCard }) {
  const [showDialog, setShowDialog] = useState(false);
  const [showJoinTest, setShowJoinTest] = useState(false);

  // Closed-testing apps play their video inside the join guide, same as the Play Store button.
  const hasVideo = Boolean(project.video || project.closedTesting);
  const openVideo = () =>
    project.closedTesting ? setShowJoinTest(true) : setShowDialog(true);

  return (
    <>
      {/* Video dialog modal */}
      {project.video && showDialog && (
        <VideoDialog
          src={project.video}
          title={project.title}
          themeColor={project.themeColor ?? "rgb(244, 63, 94)"}
          onClose={() => setShowDialog(false)}
        />
      )}

      {/* Closed-testing join guide */}
      {project.closedTesting && project.playStore && showJoinTest && (
        <JoinTestDialog
          title={project.title}
          playStore={project.playStore}
          closedTesting={project.closedTesting}
          onClose={() => setShowJoinTest(false)}
        />
      )}

      <div className="group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-xl dark:hover:shadow-black/40 transition-all duration-300 hover:-translate-y-1 flex flex-col relative">
        {project.inProgress && (
          <span className="absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-700/50">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
            In Progress
          </span>
        )}

        {project.closedTesting && (
          <button
            onClick={() => setShowJoinTest(true)}
            className="absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-700/50 cursor-pointer"
            aria-label="How to join the closed test"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            Closed Testing
          </button>
        )}

        {/* Beautiful PROMO badge */}
        {hasVideo && (
          <button
            onClick={openVideo}
            className="absolute top-3 right-3 z-10 flex items-center gap-1.5 px-3 py-1.5 rounded-full cursor-pointer border-0 bg-linear-to-r from-rose-500 via-pink-500 to-orange-400 shadow-[0_0_12px_rgba(244,63,94,0.6)] hover:shadow-[0_0_20px_rgba(244,63,94,0.85)] transition-all duration-300 hover:scale-105"
            aria-label="Watch promo video"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
            </span>
            <i className="fas fa-clapperboard text-white text-[11px]"></i>
            <span className="text-white text-[11px] font-extrabold tracking-widest uppercase">
              Promo
            </span>
          </button>
        )}

        <div
          className={`aspect-4/3 overflow-hidden bg-gray-200 dark:bg-gray-700 relative ${project.detailsId ? "cursor-pointer" : ""}`}
          onClick={
            project.detailsId
              ? () =>
                  (window.location.href = `/details?id=${project.detailsId}`)
              : undefined
          }
        >
          <Image
            src={project.image}
            alt={project.title}
            width={400}
            height={300}
            loading="lazy"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />

          {/* Play overlay — always visible, darkens on hover */}
          {hasVideo && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                openVideo();
              }}
              className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/20 group-hover:bg-black/30 group-hover:backdrop-blur-[2px] transition-all duration-300 cursor-pointer border-0"
              aria-label="Play promo video"
            >
              <div className="w-16 h-16 rounded-full bg-linear-to-br from-rose-500 to-pink-600 flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-200 ring-4 ring-white/30">
                <i className="fas fa-play text-white text-xl ml-1"></i>
              </div>
              <span className="text-white text-sm font-semibold tracking-wide drop-shadow-lg">
                Watch Promo
              </span>
            </button>
          )}
        </div>

        <div className="p-5 flex flex-col flex-1">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">
            {project.title}
          </h3>
          <div className="flex items-center gap-3 mt-auto flex-wrap">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg text-xs font-medium border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors duration-200"
              >
                <i className="fab fa-github mr-1"></i>Github
              </a>
            )}
            {project.githubOptions && (
              <button
                className="px-4 py-2 rounded-lg text-xs font-medium border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors duration-200 cursor-pointer"
                onClick={() =>
                  showGitHubOptions(
                    project.githubOptions!.front,
                    project.githubOptions!.back,
                  )
                }
              >
                <i className="fab fa-github mr-1"></i>Github
              </button>
            )}
            {project.detailsId && (
              <Link
                href={`/details?id=${project.detailsId}`}
                className="px-4 py-2 rounded-lg text-xs font-medium border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors duration-200 no-underline"
              >
                Details
              </Link>
            )}
            {project.websiteLink && (
              <a
                href={project.websiteLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-blue-600 text-white text-xs font-semibold no-underline hover:bg-blue-700 transition-all duration-200 shadow-md hover:shadow-lg hover:scale-105 group"
              >
                <i className="fas fa-globe text-base group-hover:rotate-12 transition-transform"></i>
                <span>Website</span>
              </a>
            )}
            {project.adminLink && (
              <a
                href={project.adminLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 dark:bg-slate-600 text-white text-xs font-semibold no-underline hover:bg-slate-900 dark:hover:bg-slate-500 transition-all duration-200 shadow-md hover:shadow-lg hover:scale-105 group"
              >
                <i className="fas fa-user-shield text-base group-hover:scale-110 transition-transform"></i>
                <span>Admin</span>
              </a>
            )}
            {project.playStore && !project.closedTesting && (
              <a
                href={project.playStore}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-linear-to-r from-emerald-500 to-teal-600 text-white text-xs font-semibold no-underline hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 shadow-md hover:shadow-lg hover:scale-105 group"
              >
                <i className="fab fa-google-play text-base group-hover:rotate-12 transition-transform"></i>
                <span>Play Store</span>
              </a>
            )}
            {project.closedTesting && (
              <button
                onClick={() => setShowJoinTest(true)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-linear-to-r from-emerald-500 to-teal-600 text-white text-xs font-semibold hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 shadow-md hover:shadow-lg hover:scale-105 group cursor-pointer border-0"
              >
                <i className="fab fa-google-play text-base group-hover:rotate-12 transition-transform"></i>
                <span>Play Store</span>
              </button>
            )}
            {project.playStoreComingSoon && (
              <button
                disabled
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400 text-xs font-semibold cursor-not-allowed border-0"
              >
                <i className="fab fa-google-play text-base"></i>
                <span>Play Store</span>
                <span className="text-[10px] font-medium">Soon</span>
              </button>
            )}
            {project.appStore && (
              <a
                href={project.appStore}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-black text-white text-xs font-semibold no-underline hover:bg-gray-800 transition-all duration-200 shadow-md hover:shadow-lg hover:scale-105 group"
              >
                <i className="fab fa-apple text-lg group-hover:scale-110 transition-transform"></i>
                <span>App Store</span>
              </a>
            )}
            {project.appStoreDisabled && (
              <button
                disabled
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400 text-xs font-semibold cursor-not-allowed border-0"
              >
                <i className="fab fa-apple text-lg"></i>
                <span>App Store</span>
              </button>
            )}
            {project.appStoreComingSoon && (
              <button
                disabled
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400 text-xs font-semibold cursor-not-allowed border-0"
              >
                <i className="fab fa-apple text-lg"></i>
                <span>App Store</span>
                <span className="text-[10px] font-medium">Soon</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

type Tab = "projects" | "tutorials";

// One-shot return point: saved when a tutorial is opened, consumed when the home page mounts again.
const RETURN_KEY = "projects:return";

function saveReturnPoint(e: React.MouseEvent) {
  // Modifier clicks open a new tab/window, so this page isn't actually leaving.
  if (e.metaKey || e.ctrlKey || e.shiftKey) return;
  try {
    sessionStorage.setItem(
      RETURN_KEY,
      JSON.stringify({ tab: "tutorials", scrollY: window.scrollY }),
    );
  } catch {}
}

function TutorialCardComponent({ tutorial }: { tutorial: TutorialCard }) {
  return (
    <Link
      href={tutorial.href}
      onClick={saveReturnPoint}
      className="group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-xl dark:hover:shadow-black/40 transition-all duration-300 hover:-translate-y-1 flex flex-col cursor-pointer no-underline"
    >
      <div className="aspect-video overflow-hidden bg-gray-200 dark:bg-gray-700 animate-pulse">
        <Image
          src={tutorial.image}
          alt={tutorial.title}
          width={400}
          height={225}
          loading="lazy"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-base font-bold text-gray-900 dark:text-white mb-3 leading-snug">
          {tutorial.title}
        </h3>
        <div className="mt-auto">
          <span className="inline-flex items-center gap-1.5 text-gray-900 dark:text-gray-300 text-sm font-medium">
            Read More <i className="fas fa-arrow-right text-xs"></i>
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function Projects() {
  const [activeTab, setActiveTab] = useState<Tab>("projects");
  const pendingRestore = useRef<{ tab: Tab; scrollY: number } | null>(null);

  // Coming back from a tutorial: reselect its tab before paint so the Projects grid never flashes.
  useLayoutEffect(() => {
    try {
      const saved = sessionStorage.getItem(RETURN_KEY);
      if (!saved) return;
      sessionStorage.removeItem(RETURN_KEY);
      pendingRestore.current = JSON.parse(saved);
      setActiveTab(pendingRestore.current!.tab);
    } catch {}
  }, []);

  // Scroll once the restored tab has rendered. Instant, since <html> is scroll-smooth.
  useEffect(() => {
    const pending = pendingRestore.current;
    if (!pending || pending.tab !== activeTab) return;
    window.scrollTo({ top: pending.scrollY, behavior: "instant" });
    pendingRestore.current = null;
  }, [activeTab]);

  return (
    <section
      id="projects-and-tutorials"
      className="py-20 px-6 dark:bg-gray-950 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400 tracking-wide uppercase mb-2">
            Browse My Recent
          </p>
          <h2 className="text-4xl max-sm:text-2xl font-bold text-gray-900 dark:text-white">
            Projects & Tutorials
          </h2>
        </div>

        {/* Toggle Buttons */}
        <div className="flex justify-center mb-10 gap-2">
          <button
            className={`toggle-btn px-6 py-2.5 text-sm font-semibold rounded-full border-2 border-transparent bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 cursor-pointer transition-all duration-300 shadow-sm hover:shadow-md ${activeTab === "projects" ? "active" : ""}`}
            onClick={() => setActiveTab("projects")}
          >
            <i className="fas fa-briefcase mr-2"></i>Projects
          </button>
          <button
            className={`toggle-btn px-6 py-2.5 text-sm font-semibold rounded-full border-2 border-transparent bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 cursor-pointer transition-all duration-300 shadow-sm hover:shadow-md ${activeTab === "tutorials" ? "active" : ""}`}
            onClick={() => setActiveTab("tutorials")}
          >
            <i className="fas fa-book-open mr-2"></i>Tutorials
          </button>
        </div>

        {/* Content */}
        {activeTab === "projects" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <ProjectCardComponent key={project.title} project={project} />
            ))}
          </div>
        )}

        {activeTab === "tutorials" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tutorials.map((tutorial) => (
              <TutorialCardComponent key={tutorial.title} tutorial={tutorial} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
