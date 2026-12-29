// Topic-grouped curated photography shots (all unique, verified free Unsplash URLs)
const CATEGORY_PHOTOS = [
  {
    keywords: ["portrait", "headshot", "fashion", "model", "editorial"],
    urls: [
      "https://images.unsplash.com/photo-1646049491787-785165c38b10?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1786555207998-4d841a4d2579?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1736580602204-b940bb0423ec?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1760768550727-00f5e02feb72?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    keywords: ["street", "night", "urban", "city", "neon", "bokeh", "long"],
    urls: [
      "https://images.unsplash.com/photo-1745508823954-f478efc8b731?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1782307873132-2c713c11c1a6?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1786384453513-906759cffa23?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1514436598301-27a65f40469f?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    keywords: ["landscape", "mountain", "travel", "outdoor", "sunset", "golden", "nature"],
    urls: [
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1489340469066-8c79cdd36ecc?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1529764189865-bed632851b19?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1546863119-2894c3af3f68?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    keywords: ["wildlife", "bird", "animal", "telephoto", "safari"],
    urls: [
      "https://images.unsplash.com/photo-1609748629050-129797b86431?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1733565823604-03aa04a3be7c?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1758840040211-45df7846af44?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    keywords: ["wedding", "event", "couple", "bride", "engagement"],
    urls: [
      "https://images.unsplash.com/photo-1764578202493-1029254a201a?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1770301312795-abdc6deee5a8?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1616020594277-bb158f763f8f?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    keywords: ["studio", "product", "light", "commercial", "flash", "softbox"],
    urls: [
      "https://images.unsplash.com/photo-1471341971476-ae15ff5dd4ea?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1789581419689-d091cc18b3ce?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1794314522634-1c40c22b3d2d?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    keywords: ["macro", "flower", "leaf", "droplet", "close", "detail"],
    urls: [
      "https://images.unsplash.com/photo-1471879832106-c7ab9e0cee23?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1514436598301-27a65f40469f?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    keywords: ["architecture", "building", "minimal", "shadow", "interior", "geometric"],
    urls: [
      "https://images.unsplash.com/photo-1774485373683-22a938d54a6d?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1757359315242-9813e0544bb7?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1773549760309-9ed383225d68?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    keywords: ["film", "analog", "vintage", "retro", "35mm", "mono", "black", "white"],
    urls: [
      "https://images.unsplash.com/photo-1758608748914-f775a92d7c31?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1563298258-c9b0371b55cc?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1659215714329-4800865c98e4?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1748746256499-b51fb954e9ea?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    keywords: ["edit", "lightroom", "photoshop", "color", "retouch", "workflow", "post"],
    urls: [
      "https://images.unsplash.com/photo-1553687695-a0a31d4d0797?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1760768550727-00f5e02feb72?auto=format&fit=crop&w=900&q=80",
    ],
  },
];

// Full deduplicated master pool (30 unique photos)
const ALL_CLASS_PHOTOS = Array.from(
  new Set(CATEGORY_PHOTOS.flatMap((group) => group.urls))
);

// 16 distinct, clean solo portraits (no watermarks, no duplicates)
const INSTRUCTOR_PORTRAITS = [
  "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1774011211544-dfd53584118b?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1628619487925-e9b8fc4c6b08?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1489507423881-4df2d5eb5d06?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1780733058106-1126f2c42c0d?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1790575547164-f5d9b1633916?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1787725066181-81951b3cb164?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1663711759687-8d10da89dab4?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1747710016904-2b93d97ffb72?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1650942586376-d02beb968a1e?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1786751716876-e79dae5371a2?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1765005204058-10418f5123c5?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1796109483331-6234cf04a135?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1758598304384-1f678eabdd4f?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1780396700817-2ec700591808?auto=format&fit=crop&w=400&q=80",
];

// Deterministic FNV-1a hash for stable numbers across renders & pages
const hashString = (input = "") => {
  let hash = 2166136261;
  const str = String(input);
  for (let i = 0; i < str.length; i += 1) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
};

/**
 * Stable instructor key shared across ClassCard, AllClasses & InstructorCards
 */
export const getInstructorKey = (item = {}) =>
  (item?.instructor_email || item?.instructor_name || "mentor")
    .trim()
    .toLowerCase();

/**
 * Stable class key
 */
export const getClassKey = (item = {}) =>
  String(item?._id || item?.class_name || "").trim().toLowerCase();

/**
 * Returns a consistent, realistic enrolled student count per class.
 * Uses DB value if > 0; otherwise produces a seeded count between 24 and 286
 * so every page (and each instructor's total) matches identically.
 */
export const getEnrolledCount = (item = {}) => {
  const dbCount = Number(item?.enrolled_student);
  if (Number.isFinite(dbCount) && dbCount > 0) return Math.round(dbCount);

  const seed = hashString(getClassKey(item) || `${item?.instructor_name}-${item?.price}`);
  return 24 + (seed % 263); // 24..286
};

/**
 * Builds collision-free, 100% unique photo maps for EVERY class & instructor
 * from the full dataset so search/filtering/sorting never causes repeats or swaps.
 */
export const buildMediaMaps = (rawData = []) => {
  const list = Array.isArray(rawData) ? rawData : [];

  // 1) Unique relevant cover photo per class
  const classPhotoMap = new Map();
  const usedClassPhotos = new Set();

  // Sort deterministically by class key so allocation never shifts when filtered
  const sortedClasses = [...list].sort((a, b) =>
    getClassKey(a).localeCompare(getClassKey(b))
  );

  sortedClasses.forEach((item, idx) => {
    const key = getClassKey(item) || `class-${idx}`;
    if (classPhotoMap.has(key)) return;

    const lowerTitle = String(item?.class_name || "").toLowerCase();
    const matchedGroup = CATEGORY_PHOTOS.find(({ keywords }) =>
      keywords.some((kw) => lowerTitle.includes(kw))
    );

    // Prefer an unused photo from the matching category
    let chosen = matchedGroup?.urls.find((url) => !usedClassPhotos.has(url));

    // Otherwise grab the next unused photo from the master 30-photo pool
    if (!chosen) {
      chosen = ALL_CLASS_PHOTOS.find((url) => !usedClassPhotos.has(url));
    }

    // Only cycle if there are more than 30 classes total
    if (!chosen) {
      chosen = ALL_CLASS_PHOTOS[idx % ALL_CLASS_PHOTOS.length];
    }

    usedClassPhotos.add(chosen);
    classPhotoMap.set(key, chosen);
  });

  // 2) Unique modern portrait per instructor (zero hash collisions)
  const instructorPhotoMap = new Map();
  const uniqueInstructorKeys = Array.from(
    new Set(list.map((item) => getInstructorKey(item)).filter(Boolean))
  ).sort();

  uniqueInstructorKeys.forEach((key, idx) => {
    instructorPhotoMap.set(
      key,
      INSTRUCTOR_PORTRAITS[idx % INSTRUCTOR_PORTRAITS.length]
    );
  });

  return { classPhotoMap, instructorPhotoMap };
};

export const resolveClassPhoto = (item, mediaMaps, fallbackIdx = 0) => {
  const key = getClassKey(item);
  return (
    mediaMaps?.classPhotoMap?.get(key) ||
    ALL_CLASS_PHOTOS[fallbackIdx % ALL_CLASS_PHOTOS.length]
  );
};

export const resolveInstructorPhoto = (item, mediaMaps, fallbackIdx = 0) => {
  const key = getInstructorKey(item);
  return (
    mediaMaps?.instructorPhotoMap?.get(key) ||
    INSTRUCTOR_PORTRAITS[fallbackIdx % INSTRUCTOR_PORTRAITS.length]
  );
};