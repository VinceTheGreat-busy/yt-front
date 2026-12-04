
import { ExternalLink, Code } from "lucide-react";

const TECH_STACK = [
    { name: "React", url: "https://react.dev/" },
    { name: "Vite", url: "https://vite.dev/" },
    { name: "Tailwind CSS", url: "https://tailwindcss.com/" },
    { name: "FastAPI", url: "https://fastapi.tiangolo.com/" },
    { name: "Python", url: "https://www.python.org/" },
    { name: "yt-dlp", url: "https://github.com/yt-dlp/yt-dlp" },
    { name: "FFmpeg", url: "https://ffmpeg.org/documentation.html" },
    { name: "Axios", url: "https://axios-http.com/docs/intro" },
];

const RESOURCES = [
    { name: "API Documentation", url: "https://fastapi.tiangolo.com/" },
    { name: "yt-dlp Documentation", url: "https://github.com/yt-dlp/yt-dlp#readme" },
    { name: "FFmpeg Documentation", url: "https://ffmpeg.org/documentation.html" },
];

export default function Footer() {
    return (
        <footer className="mt-auto w-full border-t border-light-outline-variant bg-light-surface">
            <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6">

                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-3 md:gap-12">

                    {/* Project */}
                    <div>
                        <h2 className="font-headline text-xl font-bold text-light-on-background">
                            YT Downloader
                        </h2>

                        <p className="mt-3 max-w-xs font-body text-sm leading-relaxed text-light-on-surface-variant">
                            A personal video and audio downloader built
                            with modern web technologies and Python.
                        </p>

                        <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-light-success-container px-3 py-1.5 font-mono text-[10px] tracking-wide text-light-on-success-container">
                            <span className="h-1.5 w-1.5 rounded-full bg-light-success" />
                            BUILT FOR LEARNING
                        </span>
                    </div>

                    {/* Tech Stack */}
                    <div>
                        <h3 className="font-headline text-base font-bold text-light-on-background">
                            Built With
                        </h3>

                        <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
                            {TECH_STACK.map((tech) => (
                                <li key={tech.name}>
                                    <a
                                        href={tech.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 font-body text-sm text-light-on-surface-variant transition hover:text-light-secondary"
                                    >
                                        <span>{tech.name}</span>
                                        <ExternalLink size={12} className="shrink-0" />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h3 className="font-headline text-base font-bold text-light-on-background">
                            Resources
                        </h3>

                        <ul className="mt-4 space-y-3">
                            {RESOURCES.map((resource) => (
                                <li key={resource.name}>
                                    <a
                                        href={resource.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 font-body text-sm text-light-on-surface-variant transition hover:text-light-secondary"
                                    >
                                        {resource.name}
                                        <ExternalLink size={12} />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-light-outline-variant pt-6 sm:flex-row">

                    <p className="text-center font-mono text-[11px] text-light-on-surface-variant sm:text-left">
                        © {new Date().getFullYear()} YT Downloader. All rights reserved.
                    </p>

                    <a
                        href="https://github.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 font-body text-sm font-medium text-light-on-surface-variant transition hover:text-light-secondary"
                    >
                        <Code size={16} />
                        GitHub
                        <ExternalLink size={12} />
                    </a>

                </div>

            </div>
        </footer>
    );
}
