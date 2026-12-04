
export default function DownloadProgress({ progress }) {
    if (!progress) return null;

    const isError = progress.status === "error";
    const isCompleted = progress.status === "completed";

    const statusText = {
        queued: "Preparing download...",
        downloading: "Downloading media...",
        processing: "Processing media...",
        completed: "Your file has been downloaded.",
        error: "Something went wrong.",
    };

    const labelText = {
        queued: "IN QUEUE",
        downloading: "RECEIVING DATA",
        processing: "PROCESSING",
        completed: "COMPLETED",
        error: "FAILED",
    };

    return (
        <div className="mt-7 rounded-xl border border-light-outline-variant bg-light-surface-container-low p-5">
            <div className="mb-4 flex items-center justify-between">
                <div>
                    <h3 className="font-headline text-sm font-bold text-light-on-background">
                        {isCompleted
                            ? "Download Complete"
                            : isError
                                ? "Download Failed"
                                : "Download Progress"}
                    </h3>

                    <p className="mt-1 font-body text-xs text-light-on-surface-variant">
                        {statusText[progress.status] || "Working..."}
                    </p>
                </div>

                <span className="font-mono text-lg font-bold text-light-on-background">
                    {progress.progress ?? 0}%
                </span>
            </div>

            <div
                className="h-2.5 w-full overflow-hidden rounded-full bg-light-surface-container-highest"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={progress.progress ?? 0}
            >
                <div
                    className={`h-full rounded-full transition-all duration-500 ${isError ? "bg-light-error" : "bg-success"
                        }`}
                    style={{
                        width: `${progress.progress ?? 0}%`,
                    }}
                />
            </div>

            <div className="mt-3 flex items-center justify-between">
                <span className="font-mono text-[11px] text-light-on-surface-variant">
                    {labelText[progress.status] || "WORKING"}
                </span>

                {progress.eta != null &&
                    progress.status === "downloading" && (
                        <span className="font-mono text-[11px] text-light-on-surface-variant">
                            ETA: {progress.eta}s
                        </span>
                    )}
            </div>

            {isError && (
                <p className="mt-3 font-body text-xs text-light-error">
                    {progress.message}
                </p>
            )}
        </div>
    );
}
