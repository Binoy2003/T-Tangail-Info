// Current job openings for T-Tangail Info (Vercel Function).
// Reads Bdjobs (jobs located in Tangail) and Teletalk (government jobs nationwide),
// drops expired ones and returns only what the page shows, with links to the originals.
// Vercel's edge keeps the answer for an hour, so the sources are asked rarely.

const BDJOBS_URL = "https://api.bdjobs.com/Jobs/api/JobSearch/GetJobSearch?isPro=0&rpp=50&Location=63&pg=";
const TELETALK_URL = "https://alljobs.teletalk.com.bd/api/v1/govt-jobs/list";
const BDJOBS_MAX_PAGES = 3;
const FETCH_TIMEOUT_MS = 12000;

const HEADERS = {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*" // public data, read by the GitHub Pages copy too
};

async function getJSON(url) {
    const response = await fetch(url, {
        headers: { Accept: "application/json", "User-Agent": "Mozilla/5.0 (compatible; T-Tangail-Info)" },
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS)
    });
    if (!response.ok) throw new Error(`${new URL(url).hostname} answered ${response.status}`);
    return response.json();
}

const text = value => (typeof value === "string" ? value.trim().slice(0, 300) : "");
const isLink = value => /^https?:\/\//i.test(value);
const isOpen = job => job.title && isLink(job.link) && new Date(job.deadline).getTime() > Date.now();

// Bdjobs gives only a date: the job stays open until the end of that day in Dhaka
const endOfDay = value => `${text(value).slice(0, 10)}T23:59:59+06:00`;

async function tangailJobs() {
    const first = await getJSON(BDJOBS_URL + 1);
    const pages = Math.min(first.common?.totalpages || 1, BDJOBS_MAX_PAGES);
    const rest = await Promise.all(
        Array.from({ length: pages - 1 }, (_, i) => getJSON(BDJOBS_URL + (i + 2)).catch(() => ({ data: [] })))
    );
    const seen = new Set();
    return [first, ...rest]
        .flatMap(page => page.data || [])
        .filter(job => job.Jobid && !seen.has(job.Jobid) && seen.add(job.Jobid))
        .map(job => ({
            title: text(job.jobTitle) || text(job.JobTitleBng),
            company: text(job.companyName),
            location: text(job.location),
            deadline: endOfDay(job.deadlineDB),
            link: `https://bdjobs.com/h/details/${encodeURIComponent(job.Jobid)}`
        }))
        .filter(isOpen);
}

async function governmentJobs() {
    const { govtJobs = [] } = await getJSON(TELETALK_URL);
    return govtJobs
        .map(job => ({
            title: text(job.job_title),
            titleBn: text(job.job_title_bn),
            company: text(job.job_utilities_govtorganization?.name),
            companyBn: text(job.job_utilities_govtorganization?.name_bn),
            deadline: text(job.deadline_date),
            link: text(job.application_site)
        }))
        .filter(isOpen);
}

export async function GET() {
    const [tangail, government] = await Promise.allSettled([tangailJobs(), governmentJobs()]);
    for (const result of [tangail, government]) {
        if (result.status === "rejected") console.error("job source failed:", result.reason?.message);
    }
    if (tangail.status === "rejected" && government.status === "rejected") {
        return new Response(JSON.stringify({ error: "sources_unavailable" }), {
            status: 502,
            headers: { ...HEADERS, "Cache-Control": "no-store" }
        });
    }
    // A half-filled list is kept only briefly, so the missing source is retried soon
    const complete = tangail.status === "fulfilled" && government.status === "fulfilled";
    return new Response(JSON.stringify({
        updated: new Date().toISOString(),
        tangail: tangail.value || [],
        government: government.value || []
    }), {
        headers: {
            ...HEADERS,
            "Cache-Control": `public, max-age=300, s-maxage=${complete ? 3600 : 120}, stale-while-revalidate=86400`
        }
    });
}
