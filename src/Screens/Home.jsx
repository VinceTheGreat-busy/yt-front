
import { useState } from "react";
import {
    Link2,
    Download,
    Video,
    Music2,
    LoaderCircle,
    CheckCircle2,
    AlertCircle,
    ClipboardPaste,
    ArrowUpRight,
} from "lucide-react";

import {
    startDownload,
    getDownloadProgress,
    getDownloadFileUrl,
} from "../services/downloadService";

import DownloadProgress from "../Components/ui/DownloadProgress";

const FORMATS = [
    {
        id: "mp4",
        name: "Video",
        description: "MP4 format",
        icon: Video,
    },
    {
        id: "mp3",
        name: "Audio Only",
        description: "MP3 format",
        icon: Music2,
    },
];

export default function Home() {
    const [url, setUrl] = useState("");
    const [format, setFormat] = useState("mp4");
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState(null);
    const [progress, setProgress] = useState(null);

    const handlePaste = async () => {
        try {
            const text = await navigator.clipboard.readText();
            setUrl(text);
            setStatus(null);
        } catch {
            setStatus({
                type: "error",
                message: "Unable to access clipboard. Please paste manually.",
            });
        }
    };

    const handleDownload = async (e) => {
        e.preventDefault();

        if (!url.trim()) {
            setStatus({
                type: "error",
                message: "Please enter a YouTube URL.",
            });
            return;
        }

        try {
            setLoading(true);
            setStatus(null);
            setProgress({
                status: "queued",
                progress: 0,
            });

            // Start download
            const response = await startDownload(url.trim(), format);
            const taskId = response.task_id;

            let task;

            // Check progress every second
            do {
                await new Promise((resolve) =>
                    setTimeout(resolve, 1000)
                );

                task = await getDownloadProgress(taskId);
                setProgress(task);

            } while (
                task.status !== "completed" &&
                task.status !== "error"
            );

            if (task.status === "completed") {
                window.location.href = getDownloadFileUrl(taskId);

                setStatus({
                    type: "success",
                    message: "Your file is downloading to your device!",
                });
            } else {
                setStatus({
                    type: "error",
                    message: task.message,
                });
            }

        } catch (error) {
            setStatus({
                type: "error",
                message:
                    error.response?.data?.detail ||
                    "Something went wrong. Please check your URL and try again.",
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 py-16 md:py-24">

            {/* Hero */}
            <section className="mx-auto w-full max-w-4xl text-center">

                <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-4 py-2">
                    <span className="h-2 w-2 rounded-full bg-green-500" />
                    <span className="font-mono text-xs tracking-wide text-gray-600">
                        YT-DLP / FFMPEG / LOCAL ENGINE
                    </span>
                </div>

                <h1 className="font-headline text-5xl font-bold leading-[1.05] tracking-tight text-gray-950 sm:text-6xl md:text-7xl">
                    Download video
                    <br />
                    <span className="text-red-600">
                        and audio cleanly.
                    </span>
                </h1>

                <p className="mx-auto mt-6 max-w-2xl font-body text-base leading-relaxed text-gray-500 sm:text-lg">
                    Paste a YouTube link, choose your preferred format,
                    and let yt-dlp handle the rest.
                </p>

            </section>

            {/* Downloader */}
            <section className="mx-auto mt-14 w-full max-w-3xl">

                <form
                    onSubmit={handleDownload}
                    className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8"
                >

                    <div className="mb-6 flex items-center gap-3">
                        <div className="rounded-xl bg-gray-100 p-3">
                            <Link2 size={21} className="text-gray-800" />
                        </div>

                        <div>
                            <h2 className="font-headline text-lg font-bold text-gray-950">
                                Media Downloader
                            </h2>
                            <p className="text-sm text-gray-500">
                                Enter the URL of your YouTube video.
                            </p>
                        </div>
                    </div>

                    {/* URL Input */}
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                        Video URL
                    </label>

                    <div className="flex flex-col gap-2 sm:flex-row">
                        <input
                            type="url"
                            value={url}
                            onChange={(e) => {
                                setUrl(e.target.value);
                                setStatus(null);
                            }}
                            placeholder="https://www.youtube.com/watch?v=..."
                            disabled={loading}
                            className="min-w-0 flex-1 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm outline-none transition placeholder:text-gray-400 focus:border-gray-900 focus:bg-white focus:ring-2 focus:ring-gray-900/10 disabled:opacity-60"
                        />

                        <button
                            type="button"
                            onClick={handlePaste}
                            disabled={loading}
                            className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-60"
                        >
                            <ClipboardPaste size={16} />
                            Paste
                        </button>
                    </div>

                    {/* Format Selection */}
                    <div className="mt-7">
                        <label className="mb-3 block text-sm font-semibold text-gray-700">
                            Output Format
                        </label>

                        <div className="grid grid-cols-2 gap-3">
                            {FORMATS.map((item) => {
                                const Icon = item.icon;
                                const active = format === item.id;

                                return (
                                    <button
                                        key={item.id}
                                        type="button"
                                        disabled={loading}
                                        onClick={() => setFormat(item.id)}
                                        className={`flex items-center gap-3 rounded-xl border p-4 text-left transition disabled:cursor-not-allowed ${active
                                            ? "border-gray-950 bg-gray-950 text-white"
                                            : "border-gray-200 bg-white text-gray-700 hover:border-gray-400"
                                            }`}
                                    >
                                        <Icon size={21} />

                                        <div>
                                            <p className="text-sm font-semibold">
                                                {item.name}
                                            </p>
                                            <p
                                                className={`text-xs ${active
                                                    ? "text-gray-300"
                                                    : "text-gray-400"
                                                    }`}
                                            >
                                                {item.description}
                                            </p>
                                        </div>

                                        {active && (
                                            <CheckCircle2
                                                size={17}
                                                className="ml-auto"
                                            />
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Download Progress */}
                    <DownloadProgress progress={progress} />

                    {/* Status */}
                    {status && (
                        <div
                            className={`mt-6 flex items-start gap-3 rounded-xl p-4 text-sm ${status.type === "success"
                                ? "bg-green-50 text-green-700"
                                : "bg-red-50 text-red-700"
                                }`}
                        >
                            {status.type === "success" ? (
                                <CheckCircle2 size={19} className="shrink-0" />
                            ) : (
                                <AlertCircle size={19} className="shrink-0" />
                            )}

                            <p>{status.message}</p>
                        </div>
                    )}

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-gray-950 px-5 py-4 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {loading ? (
                            <>
                                <LoaderCircle
                                    size={18}
                                    className="animate-spin"
                                />
                                Processing...
                            </>
                        ) : (
                            <>
                                <Download size={18} />
                                Download {format.toUpperCase()}
                            </>
                        )}
                    </button>

                    <p className="mt-4 text-center text-xs text-gray-400">
                        Powered by yt-dlp and FFmpeg
                    </p>

                </form>

            </section>

            {/* Features */}
            <section className="mx-auto mt-16 grid w-full max-w-4xl gap-8 border-t border-gray-200 pt-10 sm:grid-cols-3">

                <div>
                    <Video size={21} className="mb-3 text-gray-700" />
                    <h3 className="font-semibold text-gray-900">
                        Video Downloads
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-500">
                        Download video content in MP4 format.
                    </p>
                </div>

                <div>
                    <Music2 size={21} className="mb-3 text-gray-700" />
                    <h3 className="font-semibold text-gray-900">
                        Audio Extraction
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-500">
                        Extract audio and convert it to MP3.
                    </p>
                </div>

                <div>
                    <ArrowUpRight size={21} className="mb-3 text-gray-700" />
                    <h3 className="font-semibold text-gray-900">
                        Local Processing
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-500">
                        Process media using your own backend.
                    </p>
                </div>

            </section>

        </main>
    );
}
