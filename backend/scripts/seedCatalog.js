/**
 * Seeds Musify with a Spotify-style catalog of Hindi, Punjabi and trending
 * albums/songs using the official iTunes Search API (30s previews + artwork)
 * and Cloudinary-hosted playlist covers.
 *
 * Run from the project root: npm run seed
 * Safe to re-run: albums and songs are matched by title / iTunes track id.
 */
import "dotenv/config";
import mongoose from "mongoose";
import cloudinary from "cloudinary";
import albumModel from "../models/album.model.js";
import songModel from "../models/song.model.js";

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const SEARCH_TERMS = [
    "Karan Aujla",
    "Cheema Y",
    "Gur Sidhu",
    "Diljit Dosanjh",
    "AP Dhillon",
    "Shubh",
    "Arijit Singh",
    "Pritam",
    "Shreya Ghoshal",
    "Anuv Jain",
    "Jubin Nautiyal",
    "Badshah",
    "Jasleen Royal",
    "Shashwat Sachdev",
    "Paal Dabba",
    "B Praak",
];

const CATALOG = [
    {
        title: "Top 50 – India",
        description: "Trending • Today's biggest hits in India",
        category: "Trending",
        palette: ["#1DB954", "#0b3d24", "#eafff1"],
        tracks: [
            { title: "Ashke", artist: "Karan Aujla", desc: "Punjabi • #1 Chart Topper" },
            { title: "Straight Up", artist: "Karan Aujla", desc: "Punjabi • Chart Topper" },
            { title: "Luxury", artist: "Cheema Y", desc: "Punjabi • Trending" },
            { title: "Gehra Hua", artist: "Shashwat Sachdev", desc: "Hindi • Chart Topper" },
            { title: "Tu Mil Jaaye", artist: "Sachin-Jigar", desc: "Hindi • New Release" },
            { title: "On Top", artist: "Karan Aujla", desc: "Punjabi • Hip-Hop" },
            { title: "Antidote", artist: "Karan Aujla", desc: "Punjabi • Pop" },
            { title: "Tainu Khabar Nahi", artist: "Sachin-Jigar", desc: "Hindi • Romantic" },
            { title: "Jaiye Sajana", artist: "Shashwat Sachdev", desc: "Punjabi • Folk Fusion" },
            { title: "For A Reason", artist: "Karan Aujla", desc: "Punjabi • Trending" },
        ],
    },
    {
        title: "Punjabi Wave",
        description: "Punjabi • The new wave of Punjabi hits",
        category: "Punjabi",
        palette: ["#f59e0b", "#7c2d12", "#fff7ed"],
        tracks: [
            { title: "Brown Munde", artist: "AP Dhillon", desc: "Punjabi • Anthem" },
            { title: "Excuses", artist: "AP Dhillon", desc: "Punjabi • Pop" },
            { title: "Cheques", artist: "Shubh", desc: "Punjabi • Hip-Hop" },
            { title: "Still Rollin", artist: "Shubh", desc: "Punjabi • Chill" },
            { title: "Lover", artist: "Diljit Dosanjh", desc: "Punjabi • Romantic" },
            { title: "Born to Shine", artist: "Diljit Dosanjh", desc: "Punjabi • Anthem" },
            { title: "Mann Bharrya", artist: "B Praak", desc: "Punjabi • Soulful" },
            { title: "Yaar Ka Sataya Hua Hai", artist: "B Praak", desc: "Punjabi • Melody" },
            { title: "Naina", artist: "Diljit Dosanjh", desc: "Punjabi • Dance Pop" },
            { title: "Softly", artist: "Karan Aujla", desc: "Punjabi • Smooth" },
        ],
    },
    {
        title: "Bollywood Romance",
        description: "Hindi • Heartfelt Bollywood melodies",
        category: "Hindi",
        palette: ["#ec4899", "#4c0519", "#fff1f2"],
        tracks: [
            { title: "Kesariya", artist: "Pritam", desc: "Hindi • Romantic" },
            { title: "Apna Bana Le", artist: "Arijit Singh", desc: "Hindi • Romantic" },
            { title: "Heeriye", artist: "Jasleen Royal", desc: "Hindi • Soulful" },
            { title: "Satranga", artist: "Arijit Singh", desc: "Hindi • Melody" },
            { title: "Tujhe Kitna Chahne Lage", artist: "Arijit Singh", desc: "Hindi • Romantic" },
            { title: "Hawayein", artist: "Pritam", desc: "Hindi • Classic Romance" },
            { title: "Tum Se Hi", artist: "Pritam", desc: "Hindi • Evergreen" },
            { title: "Qaafirana", artist: "Arijit Singh", desc: "Hindi • Acoustic" },
            { title: "Jeene Laga Hoon", artist: "Shreya Ghoshal", desc: "Hindi • Romantic" },
            { title: "Ranjha", artist: "Jasleen Royal", desc: "Hindi • Folk Romance" },
        ],
    },
    {
        title: "Desi Party Anthems",
        description: "Punjabi • High-energy party & dhol beats",
        category: "Punjabi",
        palette: ["#8b5cf6", "#2e1065", "#f5f3ff"],
        tracks: [
            { title: "Jackpot", artist: "Cheema Y", desc: "Punjabi • Party" },
            { title: "Brownie", artist: "Cheema Y", desc: "Punjabi • Banger" },
            { title: "Wavy", artist: "Karan Aujla", desc: "Punjabi • Party" },
            { title: "Winning Speech", artist: "Karan Aujla", desc: "Punjabi • Anthem" },
            { title: "Proper Patola", artist: "Badshah", desc: "Punjabi • Dance" },
            { title: "Dj Waley Babu", artist: "Badshah", desc: "Punjabi • Club" },
            { title: "Kar Gayi Chull", artist: "Badshah", desc: "Hindi • Dance" },
            { title: "G.O.A.T.", artist: "Diljit Dosanjh", desc: "Punjabi • Anthem" },
            { title: "She Move It Like", artist: "Badshah", desc: "Punjabi • Party" },
            { title: "Morni", artist: "Badshah", desc: "Punjabi • Folk Pop" },
        ],
    },
    {
        title: "Indie & Acoustic India",
        description: "Hindi • Soulful indie & acoustic gems",
        category: "Hindi",
        palette: ["#14b8a6", "#042f2e", "#f0fdfa"],
        tracks: [
            { title: "Husn", artist: "Anuv Jain", desc: "Hindi • Indie" },
            { title: "Arz Kiya Hai", artist: "Anuv Jain", desc: "Hindi • Coke Studio" },
            { title: "Jo Tum Mere Ho", artist: "Anuv Jain", desc: "Hindi • Acoustic" },
            { title: "Baarishein", artist: "Anuv Jain", desc: "Hindi • Indie" },
            { title: "Kho Gaye Hum Kahan", artist: "Jasleen Royal", desc: "Hindi • Indie Pop" },
            { title: "Sahiba", artist: "Jasleen Royal", desc: "Hindi • Soulful" },
            { title: "Afsos", artist: "Anuv Jain", desc: "Hindi • Indie" },
            { title: "Humnava Mere", artist: "Jubin Nautiyal", desc: "Hindi • Ballad" },
            { title: "Phir Se", artist: "Shashwat Sachdev", desc: "Hindi • Soulful" },
            { title: "Sitaare", artist: "Arijit Singh", desc: "Hindi • Melody" },
        ],
    },
    {
        title: "Trending Now 2026",
        description: "Trending • Fresh releases you can't miss",
        category: "Trending",
        palette: ["#ef4444", "#450a0a", "#fef2f2"],
        tracks: [
            { title: "Aeroplane", artist: "Paal Dabba", desc: "Tamil • Viral Hit" },
            { title: "Barbaad", artist: "Jubin Nautiyal", desc: "Hindi • Trending" },
            { title: "Inaam", artist: "Jasleen Royal", desc: "Hindi • New Release" },
            { title: "Saiyaara Reprise - Female", artist: "Shreya Ghoshal", desc: "Hindi • Trending" },
            { title: "Thodi Si Daaru", artist: "AP Dhillon", desc: "Punjabi • New Release" },
            { title: "Tu Keh De Toh", artist: "Anuv Jain", desc: "Hindi • New Release" },
            { title: "Low Fade", artist: "Karan Aujla", desc: "Punjabi • Trending" },
            { title: "Baba Marley", artist: "Cheema Y", desc: "Punjabi • Trending" },
            { title: "Aakhri Ishq", artist: "Jubin Nautiyal", desc: "Hindi • New Release" },
            { title: "KALYANI (Remix)", artist: "Shreya Ghoshal", desc: "Hindi • Remix" },
        ],
    },
];

function normalize(value = "") {
    return value
        .toLowerCase()
        .replace(/[^\p{L}\p{N}\s]/gu, " ")
        .replace(/\s+/g, " ")
        .trim();
}

function coreTitle(value = "") {
    return normalize(
        value
            .replace(/\(from\s[^)]*\)/gi, " ")
            .replace(/\[[^\]]*\]/g, " ")
            .replace(/feat\.?\s[^(]*/gi, " ")
            .replace(/\(feat\.[^)]*\)/gi, " ")
            .replace(/\(cover version\)/gi, " ")
            .replace(/coke studio bharat/gi, " ")
    )
        .replace(/\b(remix|reprise|lofi|lo fi)\b/g, "")
        .trim();
}

function normalizeArtist(value = "") {
    const result = normalize(value);
    return result.includes("praak") ? "b praak" : result;
}

async function fetchItunesPool() {
    const pool = [];
    for (const term of SEARCH_TERMS) {
        const url = `https://itunes.apple.com/search?term=${encodeURIComponent(term)}&entity=song&country=IN&limit=100`;
        for (let attempt = 0; attempt < 3; attempt++) {
            try {
                const res = await fetch(url);
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                const data = await res.json();
                const results = (data.results || []).filter((item) => item.previewUrl && item.artworkUrl100);
                pool.push(...results);
                console.log(`iTunes: ${term} -> ${results.length} playable tracks`);
                break;
            } catch (error) {
                if (attempt === 2) console.warn(`iTunes: failed for ${term}: ${error.message}`);
                else await sleep(2500 * (attempt + 1));
            }
        }
        await sleep(350);
    }

    const byId = new Map();
    for (const item of pool) byId.set(item.trackId, item);
    return [...byId.values()];
}

function findTrack(pool, spec, usedTrackIds, usedTitles) {
    const wantedTitle = coreTitle(spec.title);
    const wantedArtist = normalizeArtist(spec.artist);

    const candidates = pool
        .filter((item) => !usedTrackIds.has(item.trackId))
        .filter((item) => coreTitle(item.trackName) === wantedTitle)
        .map((item) => {
            const artist = normalize(item.artistName);
            let score = artist.includes(wantedArtist) ? 10 : 0;
            if (normalize(item.trackName).includes(normalize(spec.title))) score += 5;
            if (!/\(from\s|remix|reprise|cover|lofi|karaoke|instrumental/i.test(item.trackName)) score += 3;
            if (!usedTitles.has(wantedTitle + "|" + wantedArtist)) score += 1;
            return { item, score };
        })
        .sort((a, b) => b.score - a.score || (b.item.releaseDate || "").localeCompare(a.item.releaseDate || ""));

    if (!candidates.length || candidates[0].score < 3) return null;
    return candidates[0].item;
}

function coverSvg(album) {
    const escapeXml = (text) =>
        text.replace(/[<>&'"]/g, (ch) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" })[ch]);

    const [from, to, ink] = album.palette;
    const words = album.title.toUpperCase().split(" ");
    const lines = [];
    let current = "";
    for (const word of words) {
        if ((current + " " + word).trim().length > 15 && current) {
            lines.push(current.trim());
            current = word;
        } else {
            current = (current + " " + word).trim();
        }
    }
    if (current) lines.push(current.trim());

    const titleSize = lines.length > 3 ? 54 : 62;
    const startY = 330 - ((lines.length - 1) * titleSize) / 2;
    const titleMarkup = lines
        .map((line, index) => `<text x="48" y="${startY + index * (titleSize + 6)}" font-size="${titleSize}" font-weight="900" fill="${ink}" letter-spacing="-1">${escapeXml(line)}</text>`)
        .join("\n");

    return `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${from}"/>
      <stop offset="100%" stop-color="${to}"/>
    </linearGradient>
  </defs>
  <rect width="600" height="600" fill="url(#bg)"/>
  <circle cx="470" cy="130" r="190" fill="white" opacity="0.10"/>
  <circle cx="470" cy="130" r="130" fill="none" stroke="white" stroke-opacity="0.25" stroke-width="3"/>
  <circle cx="120" cy="520" r="150" fill="black" opacity="0.12"/>
  <path d="M0 470 Q150 420 300 470 T600 470 L600 600 L0 600 Z" fill="black" opacity="0.14"/>
  <text x="48" y="70" font-family="Arial, Helvetica, sans-serif" font-size="20" font-weight="700" letter-spacing="4" fill="${ink}" opacity="0.85">MUSIFY PLAYLIST</text>
  <g font-family="Arial, Helvetica, sans-serif">
    ${titleMarkup}
  </g>
  <rect x="48" y="500" width="${Math.max(150, album.category.length * 16 + 50)}" height="46" rx="23" fill="black" opacity="0.35"/>
  <text x="72" y="530" font-family="Arial, Helvetica, sans-serif" font-size="20" font-weight="700" letter-spacing="2" fill="${ink}">${escapeXml(album.category.toUpperCase())}</text>
  <text x="552" y="530" text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-size="18" font-weight="700" fill="${ink}" opacity="0.8">♪</text>
</svg>`;
}

async function uploadCover(album) {
    const slug = album.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const publicId = `musify/covers/${slug}`;
    const dataUri = `data:image/svg+xml;base64,${Buffer.from(coverSvg(album)).toString("base64")}`;
    const result = await cloudinary.v2.uploader.upload(dataUri, {
        public_id: publicId,
        overwrite: true,
        resource_type: "image",
    });
    return { id: result.public_id, url: result.secure_url };
}

async function seed() {
    cloudinary.v2.config({
        cloud_name: process.env.Cloud_Name,
        api_key: process.env.Cloud_Api,
        api_secret: process.env.Cloud_Secret,
    });

    await mongoose.connect(process.env.MONGO_URI, { dbName: "Musify" });
    console.log("Connected to MongoDB (Musify)");

    const pool = await fetchItunesPool();
    console.log(`iTunes pool ready: ${pool.length} tracks`);

    const usedTrackIds = new Set();
    const usedTitles = new Set();
    let albumsAdded = 0;
    let songsAdded = 0;
    let songsUpdated = 0;
    const missing = [];

    for (const spec of CATALOG) {
        let album = await albumModel.findOne({ title: spec.title });
        if (!album) {
            const thumbnail = await uploadCover(spec);
            album = await albumModel.create({
                title: spec.title,
                description: spec.description,
                category: spec.category,
                thumbnail,
            });
            albumsAdded++;
            console.log(`Album created: ${spec.title}`);
        } else {
            if (!album.category || !album.thumbnail?.url) {
                album.category = spec.category;
                if (!album.thumbnail?.url) album.thumbnail = await uploadCover(spec);
                await album.save();
            }
            console.log(`Album exists: ${spec.title}`);
        }

        for (const trackSpec of spec.tracks) {
            const track = findTrack(pool, trackSpec, usedTrackIds, usedTitles);
            if (!track) {
                missing.push(`${spec.title}: ${trackSpec.title} - ${trackSpec.artist}`);
                continue;
            }
            usedTrackIds.add(track.trackId);
            usedTitles.add(coreTitle(trackSpec.title) + "|" + normalizeArtist(trackSpec.artist));

            const audioId = `itunes-${track.trackId}`;
            const payload = {
                title: trackSpec.title,
                description: trackSpec.desc,
                singer: trackSpec.artist,
                album: album._id.toString(),
                category: spec.category,
                thumbnail: {
                    id: `itunes-art-${track.trackId}`,
                    url: track.artworkUrl100.replace("100x100bb", "600x600bb"),
                },
                audio: {
                    id: audioId,
                    url: track.previewUrl,
                },
            };

            const result = await songModel.updateOne(
                { "audio.id": audioId },
                { $set: payload },
                { upsert: true }
            );
            if (result.upsertedCount) songsAdded++;
            else songsUpdated++;
        }
    }

    console.log("\n--- Seed summary ---");
    console.log(`Albums added: ${albumsAdded} / ${CATALOG.length}`);
    console.log(`Songs added: ${songsAdded}, updated: ${songsUpdated}`);
    console.log(`Total albums in DB: ${await albumModel.countDocuments()}`);
    console.log(`Total songs in DB: ${await songModel.countDocuments()}`);
    if (missing.length) {
        console.log("Tracks not found on iTunes:");
        missing.forEach((item) => console.log(`  - ${item}`));
    }

    await mongoose.disconnect();
}

seed().catch(async (error) => {
    console.error("Seed failed:", error);
    await mongoose.disconnect().catch(() => {});
    process.exit(1);
});
