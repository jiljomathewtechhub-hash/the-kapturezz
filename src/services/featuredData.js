// src/services/featuredData.js

/* ---------------------------------------------------------
   Photos catalog (shared)
   Each item: { id, title, src, thumb, category, alt, price }
   --------------------------------------------------------- */
export const photoCatalog = [
  { id: 1,  title: "Majestic Mount Sneffels", src: "https://media.istockphoto.com/id/1453838542/photo/last-light-on-mount-sneffels.jpg?s=612x612&w=0&k=20&c=IBOZYpAjhV5hFEL8yKYmY2ZCyCaGEOrXR5VZI13NMRI=", thumb: "https://media.istockphoto.com/id/1453838542/photo/last-light-on-mount-sneffels.jpg?s=612x612&w=0&k=20&c=IBOZYpAjhV5hFEL8yKYmY2ZCyCaGEOrXR5VZI13NMRI=", category: "Mountains", alt: "Majestic Mount Sneffels", price: 65 },
  { id: 2,  title: "Golden Mountain Sunrise", src: "https://images.pexels.com/photos/618833/pexels-photo-618833.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", thumb: "https://images.pexels.com/photos/618833/pexels-photo-618833.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", category: "Mountains", alt: "Golden Mountain Sunrise", price: 68 },
  { id: 3,  title: "Alpine Lake Reflections", src: "https://thumbs.dreamstime.com/b/idyllic-summer-landscape-clear-mountain-lake-alps-45054687.jpg", thumb: "https://thumbs.dreamstime.com/b/idyllic-summer-landscape-clear-mountain-lake-alps-45054687.jpg", category: "Mountains", alt: "Alpine Lake Reflections", price: 72 },
  { id: 4,  title: "Teton Peaks at Dawn", src: "https://www.wildnatureimages.com/images/640/070620-014-The-Tetons.jpg", thumb: "https://www.wildnatureimages.com/images/640/070620-014-The-Tetons.jpg", category: "Mountains", alt: "Teton Peaks at Dawn", price: 70 },

  { id: 5,  title: "Sunlit Woodland Path", src: "https://media.istockphoto.com/id/1446199740/photo/path-through-a-sunlit-forest.jpg?s=612x612&w=0&k=20&c=DuozAED7qfI5E6PcVb4bHtFJ_uM_n1duok56j_liLEA=", thumb: "https://media.istockphoto.com/id/1446199740/photo/path-through-a-sunlit-forest.jpg?s=612x612&w=0&k=20&c=DuozAED7qfI5E6PcVb4bHtFJ_uM_n1duok56j_liLEA=", category: "Forests", alt: "Sunlit Woodland Path", price: 55 },
  { id: 6,  title: "Spring Forest Glow", src: "https://media.istockphoto.com/id/1419410282/photo/silent-forest-in-spring-with-beautiful-bright-sun-rays.jpg?s=612x612&w=0&k=20&c=UHeb1pGOw6ozr6utsenXHhV19vW6oiPIxDqhKCS2Llk=", thumb: "https://media.istockphoto.com/id/1419410282/photo/silent-forest-in-spring-with-beautiful-bright-sun-rays.jpg?s=612x612&w=0&k=20&c=UHeb1pGOw6ozr6utsenXHhV19vW6oiPIxDqhKCS2Llk=", category: "Forests", alt: "Spring Forest Glow", price: 58 },
  { id: 7,  title: "Hidden Forest Trail", src: "https://thumbs.dreamstime.com/b/forest-path-v3-13197528.jpg", thumb: "https://thumbs.dreamstime.com/b/forest-path-v3-13197528.jpg", category: "Forests", alt: "Hidden Forest Trail", price: 52 },
  { id: 8,  title: "Mystic Green Canopy", src: "https://assets.cntraveller.in/photos/686f6bd2aeda7635f6511914/master/w_1024%2Cc_limit/Forest%2520lead.jpg", thumb: "https://assets.cntraveller.in/photos/686f6bd2aeda7635f6511914/master/w_1024%2Cc_limit/Forest%2520lead.jpg", category: "Forests", alt: "Mystic Green Canopy", price: 60 },

  { id: 9,  title: "Crashing Blue Wave", src: "https://media.istockphoto.com/id/104669275/photo/ocean-wave.jpg?s=612x612&w=0&k=20&c=YqJ5H_NmORC6HPYHplIyzBpPEf3egtfJfn-r0C9addI=", thumb: "https://media.istockphoto.com/id/104669275/photo/ocean-wave.jpg?s=612x612&w=0&k=20&c=YqJ5H_NmORC6HPYHplIyzBpPEf3egtfJfn-r0C9addI=", category: "Oceans", alt: "Crashing Blue Wave", price: 75 },
  { id: 10, title: "Turquoise Ocean Breeze", src: "https://t3.ftcdn.net/jpg/01/34/53/74/360_F_134537443_VendrqyXIWyHrZgxdIsfyKUost734JDP.jpg", thumb: "https://t3.ftcdn.net/jpg/01/34/53/74/360_F_134537443_VendrqyXIWyHrZgxdIsfyKUost734JDP.jpg", category: "Oceans", alt: "Turquoise Ocean Breeze", price: 78 },
  { id: 11, title: "Golden Sunset Surf", src: "https://thumbs.dreamstime.com/b/sea-water-ocean-wave-surfing-surface-colorful-vibrant-sunset-barrel-shape-124362369.jpg", thumb: "https://thumbs.dreamstime.com/b/sea-water-ocean-wave-surfing-surface-colorful-vibrant-sunset-barrel-shape-124362369.jpg", category: "Oceans", alt: "Golden Sunset Surf", price: 80 },
  { id: 12, title: "Endless Horizon", src: "https://cdn.shortpixel.ai/spai/q_glossy+w_1056+h_704+to_auto+ret_img/onehome.org.uk/wp-content/uploads/2021/06/Ocean.jpg", thumb: "https://cdn.shortpixel.ai/spai/q_glossy+w_1056+h_704+to_auto+ret_img/onehome.org.uk/wp-content/uploads/2021/06/Ocean.jpg", category: "Oceans", alt: "Endless Horizon", price: 82 },

  { id: 13, title: "Sahara Dunes at Sunset", src: "https://whc.unesco.org/uploads/thumbs/site_1505_0011-1200-630-20160616154958.jpg", thumb: "https://whc.unesco.org/uploads/thumbs/site_1505_0011-1200-630-20160616154958.jpg", category: "Deserts", alt: "Sahara Dunes at Sunset", price: 45 },
  { id: 14, title: "Oasis in the Sands", src: "https://images.nationalgeographic.org/image/upload/v1638890138/EducationHub/photos/seba-oasis.jpg", thumb: "https://images.nationalgeographic.org/image/upload/v1638890138/EducationHub/photos/seba-oasis.jpg", category: "Deserts", alt: "Oasis in the Sands", price: 48 },
  { id: 15, title: "Golden Desert Landscape", src: "https://res.cloudinary.com/ddjuftfy2/image/upload/f_webp,c_fill,q_auto/memphis/xlarge/d0d530aaa61ccf5b0333dd82dcd6ead4.jpg", thumb: "https://res.cloudinary.com/ddjuftfy2/image/upload/f_webp,c_fill,q_auto/memphis/xlarge/d0d530aaa61ccf5b0333dd82dcd6ead4.jpg", category: "Deserts", alt: "Golden Desert Landscape", price: 50 },

  { id: 16, title: "Seljalandsfoss Cascade", src: "https://www.travelandleisure.com/thmb/LX4znxqtKQYJ3QPu4ArNCuvJw_s=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/seljalandsfoss-iceland-1-WATERFALLS1021-e9c2348a42c841d5b9d661d16dcdcf8c.jpg", thumb: "https://www.travelandleisure.com/thmb/LX4znxqtKQYJ3QPu4ArNCuvJw_s=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/seljalandsfoss-iceland-1-WATERFALLS1021-e9c2348a42c841d5b9d661d16dcdcf8c.jpg", category: "Waterfalls", alt: "Seljalandsfoss Cascade", price: 70 },
  { id: 17, title: "Mountain Stream Falls", src: "https://media.istockphoto.com/id/496033591/photo/upper-catabwa-falls.jpg?s=612x612&w=0&k=20&c=KhXl99TTH-bF2Mae0T6uaGPbMmKA5TW0XmN7z74nBko=", thumb: "https://media.istockphoto.com/id/496033591/photo/upper-catabwa-falls.jpg?s=612x612&w=0&k=20&c=KhXl99TTH-bF2Mae0T6uaGPbMmKA5TW0XmN7z74nBko=", category: "Waterfalls", alt: "Mountain Stream Falls", price: 68 },
  { id: 18, title: "Crystal Flow Falls", src: "https://media.istockphoto.com/id/496033591/photo/upper-catabwa-falls.jpg?s=612x612&w=0&k=20&c=KhXl99TTH-bF2Mae0T6uaGPbMmKA5TW0XmN7z74nBko=", thumb: "https://media.istockphoto.com/id/496033591/photo/upper-catabwa-falls.jpg?s=612x612&w=0&k=20&c=KhXl99TTH-bF2Mae0T6uaGPbMmKA5TW0XmN7z74nBko=", category: "Waterfalls", alt: "Crystal Flow Falls", price: 72 },

  { id: 19, title: "Calm Cloudy Horizon", src: "https://img.freepik.com/free-photo/white-cloud-blue-sky-sea_74190-4488.jpg", thumb: "https://img.freepik.com/free-photo/white-cloud-blue-sky-sea_74190-4488.jpg", category: "Skies", alt: "Calm Cloudy Horizon", price: 85 },
  { id: 20, title: "Fiery Sunset Clouds", src: "https://images.unsplash.com/photo-1657598339759-fd1432d833f0?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2xvdWRzJTIwaW4lMjBza3l8ZW58MHx8MHx8fDA%3D", thumb: "https://images.unsplash.com/photo-1657598339759-fd1432d833f0?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2xvdWRzJTIwaW4lMjBza3l8ZW58MHx8MHx8fDA%3D", category: "Skies", alt: "Fiery Sunset Clouds", price: 90 },
  { id: 21, title: "Dreamy Sky Over Ocean", src: "https://cdn.pixabay.com/photo/2022/03/06/05/30/clouds-7050884_1280.jpg", thumb: "https://cdn.pixabay.com/photo/2022/03/06/05/30/clouds-7050884_1280.jpg", category: "Skies", alt: "Dreamy Sky Over Ocean", price: 88 },
];

/* ---------------------------------------------------------
   Videos catalog (shared)
   For Home we use thumbnails. Videos page embeds YouTube.
   Each entry: { id, category, title, ytId, embedUrl, watchUrl, thumbnail, desc }
   --------------------------------------------------------- */
const rawVideoSources = {
  mountains: [
    "https://www.youtube.com/embed/QoaDkejcHSc?si=TRhosnAbE-aLr7sn",
    "https://www.youtube.com/embed/ti39UJYgc5s?si=r_tbu0pSJSfLATE6",
    "https://www.youtube.com/embed/ZRU6VemlA14?si=XoRY1efyjiCHEquX",
    "https://www.youtube.com/embed/gCRNEJxDJKM?si=gsHphH6VR3yXuzIo",
  ],
  forests: [
    "https://www.youtube.com/embed/es4x5R-rV9s?si=MYgv5XI0q58se9nd",
    "https://www.youtube.com/embed/i2COEeNM-M8?si=dNGSKL8dL-5CceM_",
    "https://www.youtube.com/embed/eNUpTV9BGac?si=CvXwhgYoyAcvkn_M",
    "https://www.youtube.com/embed/7IZ-Fek2kzE?si=IEBmemketMRsSg3O",
  ],
  oceans: [
    "https://www.youtube.com/embed/EF8C4v7JIbA?si=t4H2O9pNZt8yvYbu",
    "https://www.youtube.com/embed/YFmV_MRSD7M?si=sqnLVz2Qa1lzlavA",
    "https://www.youtube.com/embed/m1IUGdK7X0U?si=CvZF-r6Uw-2P-lZd",
    "https://www.youtube.com/embed/CSgDjZ_Vv8g?si=j0Yer51fhdZknrhg",
  ],
  deserts: [
    "https://www.youtube.com/embed/n4crvs-KTBw?si=KHaod0dwD9ADcQ0C",
    "https://www.youtube.com/embed/SgFbEQp_muo?si=ZLrVMVw2gueCPwnS",
    "https://www.youtube.com/embed/zTstuuZZznU?si=ythSOJOr6kdCO06a",
    "https://www.youtube.com/embed/E2RzuoQ1t7k?si=EPwSYc8tyO4RDT9N",
  ],
  waterfalls: [
    "https://www.youtube.com/embed/ufZoZzDjjzE?si=5tNWs8JUwCl5yQkm",
    "https://www.youtube.com/embed/d-kYRwDH-CQ?si=3XEYl8bSAbRWEFzr",
    "https://www.youtube.com/embed/gPQRObKvGe4?si=29BuGJSzdLTMVXYb",
    "https://www.youtube.com/embed/mAmMX3YB2cI?si=gHv8ESmm7A0AD3kK",
  ],
};

const titles = {
  mountains: ["Sunrise Over Alpine Peaks","Misty Ridge Morning Hike","Glacial Valley Panorama","Golden Hour on Snowy Summits"],
  forests:   ["Ancient Temperate Forest Walk","Dawn Light Through the Pines","Forest Stream & Birdsong","Deep Woods — Quiet Canopy"],
  oceans:    ["Coral Reef — Underwater Life","Coastal Cliffs & Rolling Waves","Open Ocean — Calm Horizon","Tide Pools & Rocky Shores"],
  deserts:   ["Desert Dunes at Sunset","Oasis Trail — Desert Flora","Wide Sand Sea — Lonely Horizon","Plateau Wind & Golden Sands"],
  waterfalls:["Thunderfall — Mighty Cascade","Hidden Falls in the Rainforest","Mountain Steps — Cascading Streams","Serene Plunge Pool & Mist"],
};

const descs = {
  mountains: ["A glowing sunrise paints the alpine peaks in warm light.","Fog drifts along knife-edge ridgelines during a calm ascent.","A sweeping aerial of a vast, ice-carved valley.","Evening rays light up fresh snow across the range."],
  forests:   ["Ancient trunks and mossy floors guide a slow wander.","Soft morning beams filter through tall, resin-scented pines.","Clear water chatters over stones while birds call nearby.","Deep green understory hushes the world to a whisper."],
  oceans:    ["Schools of fish weave through bright corals.","Swell lines hammer sea cliffs beneath a pastel sky.","Glasslike water stretches to a tranquil horizon.","Tidal pools reveal tiny worlds between the rocks."],
  deserts:   ["Wind-sculpted dunes glow amber at sunset.","Palm shade and wild blooms ring a quiet oasis.","Endless sand flats fade into heat-hazed distance.","High plateaus whistle with steady desert wind."],
  waterfalls:["A roaring curtain of water thunders into a gorge.","A slender fall hides deep within rainforest vines.","Terraced streams step rhythmically over granite.","Mist drifts across a calm turquoise plunge pool."],
};

function youTubeId(url){
  const m = url.match(/(?:embed\/|v=|youtu\.be\/)([a-zA-Z0-9_-]{6,})/);
  return m ? m[1] : "";
}
const embedUrl = (id) => `https://www.youtube.com/embed/${id}?rel=0&enablejsapi=1&modestbranding=1`;
const watchUrl = (id) => `https://www.youtube.com/watch?v=${id}`;
const thumbUrl = (id) => `https://img.youtube.com/vi/${id}/hqdefault.jpg`;

export const videoCatalogByCategory = Object.fromEntries(
  Object.entries(rawVideoSources).map(([key, urls]) => {
    const list = urls.map((u, i) => {
      const id = youTubeId(u);
      return {
        id: `${key}-${i+1}`,
        category: key,
        title: titles[key]?.[i] || `${key} ${i+1}`,
        ytId: id,
        embedUrl: embedUrl(id),
        watchUrl: watchUrl(id),
        thumbnail: thumbUrl(id),
        desc: descs[key]?.[i] || "",
      };
    });
    return [key, list];
  })
);

/* ---------------------------------------------------------
   Helpers: first item per unique category
   --------------------------------------------------------- */
function firstByCategory(list, catKey = "category") {
  const seen = new Set(); const out = [];
  for (const item of list) {
    const key = String(item[catKey]).toLowerCase();
    if (!seen.has(key)) { seen.add(key); out.push(item); }
  }
  return out;
}

export function getFeaturedPhotosByCategory() {
  return firstByCategory(photoCatalog).map(p => ({
    category: p.category,
    title: p.title,
    src: p.thumb || p.src,
    price: new Intl.NumberFormat("en-CA",{style:"currency",currency:"CAD",maximumFractionDigits:0}).format(p.price ?? 0)
  }));
}

export function getFeaturedVideosByCategory() {
  // pick the first from each key in videoCatalogByCategory
  const arr = Object.keys(videoCatalogByCategory).map(k => videoCatalogByCategory[k][0]).filter(Boolean);
  return firstByCategory(arr).map(v => ({
    category: v.category,
    title: v.title,
    thumbnail: v.thumbnail,
    watchUrl: v.watchUrl
  }));
}
