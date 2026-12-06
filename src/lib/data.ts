import { parse } from "yaml";
import type { ResumeData } from "./types";

const RESUME_YAML_URL =
    "https://raw.githubusercontent.com/adityarao2005/resume-ci-automation/refs/heads/main/data/master.yaml";

const MONTH_INDEX: Record<string, number> = {
    jan: 0,
    january: 0,
    feb: 1,
    february: 1,
    mar: 2,
    march: 2,
    apr: 3,
    april: 3,
    may: 4,
    jun: 5,
    june: 5,
    jul: 6,
    july: 6,
    aug: 7,
    august: 7,
    sep: 8,
    sept: 8,
    september: 8,
    oct: 9,
    october: 9,
    nov: 10,
    november: 10,
    dec: 11,
    december: 11,
};

function parseResumeDate(dateStr?: string): number {
    if (!dateStr) return 0;
    const normalized = dateStr.replace(/\(.*?\)/g, "").trim().toLowerCase();
    if (normalized.includes("present") || normalized.includes("current")) {
        return Number.MAX_SAFE_INTEGER;
    }

    const parts = normalized.split(/\s+/);
    if (parts.length >= 2) {
        const month = MONTH_INDEX[parts[0]];
        const year = Number.parseInt(parts[1], 10);
        if (month !== undefined && !Number.isNaN(year)) {
            return year * 12 + month;
        }
    }

    const yearOnly = Number.parseInt(normalized, 10);
    return Number.isNaN(yearOnly) ? 0 : yearOnly * 12;
}

function sortByDateDesc<T extends { start_date: string; end_date: string }>(items: T[]): T[] {
    return [...items].sort((a, b) => {
        const endDiff = parseResumeDate(b.end_date) - parseResumeDate(a.end_date);
        if (endDiff !== 0) return endDiff;
        return parseResumeDate(b.start_date) - parseResumeDate(a.start_date);
    });
}

export async function fetchResumeData(): Promise<ResumeData> {
    const res = await fetch(RESUME_YAML_URL);
    if (!res.ok) {
        throw new Error(`Failed to fetch resume data: ${res.statusText}`);
    }
    const text = await res.text();
    const data = parse(text) as ResumeData;

    return {
        ...data,
        education: sortByDateDesc(data.education ?? []),
        experiences: sortByDateDesc(data.experiences ?? []),
        projects: sortByDateDesc(data.projects ?? []),
        extra_curriculars: sortByDateDesc(data.extra_curriculars ?? []),
    };
}

/** Get the list of art image paths from the public/images/art directory */
export function getArtImages(): string[] {
    // These are the images copied into public/images/art
    const images = [
        "IMG_0672.jpg",
        "IMG_1300.jpg",
        "IMG_1494.jpg",
        "IMG_1646.jpg",
        "IMG_1887.JPG",
        "PHOTO-2022-06-09-18-54-10.jpg",
        "SCAN0000.JPG",
        "SCAN0001.JPG",
        "SCAN0002.JPG",
        "SCAN0003.JPG",
        "SCAN0004.JPG",
        "SCAN0005.JPG",
        "SCAN0006.JPG",
        "SCAN0007.JPG",
        "SCAN0008.JPG",
        "SCAN0009.JPG",
        "SCAN0010.JPG",
        "SCAN0011.JPG",
        "SCAN0012.JPG",
        "SCAN0013.JPG",
        "SCAN0014.JPG",
        "SCAN0015.JPG",
        "SCAN0016.JPG",
        "SCAN0017.JPG",
        "SCAN0018.JPG",
        "SCAN0019.JPG",
        "SCAN0020.JPG",
        "SCAN0021.JPG",
        "SCAN0022.JPG",
        "SCAN0023.JPG",
        "SCAN0024.JPG",
        "SCAN0025.JPG",
        "SCAN0026.JPG",
        "SCAN0027.JPG",
        "SCAN0028.JPG",
        "SCAN0029.JPG",
        "SCAN0030.JPG",
        "SCAN0031.JPG",
        "SCAN0032.JPG",
        "SCAN0033.JPG",
        "SCAN0034.JPG",
        "SCAN0036.JPG",
        "SCAN0037.JPG",
        "SCAN0038.JPG",
    ];
    return images.map((img) => `/images/art/${img}`);
}
