export default function Loading() {
    return (
        <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[#fbf8f1] px-5 pt-24 text-[#292820]">
            <div className="h-11 w-11 animate-spin rounded-full border-4 border-[#eee7dc] border-t-[#df513e]" />
            <p className="mt-4 text-sm font-semibold text-[#817e73]">
                Preparing something delicious...
            </p>
        </div>
    );
}
