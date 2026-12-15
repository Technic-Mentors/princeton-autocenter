import fs from "fs";
import path from "path";
import { services } from "./src/data/services.js";
import { businessInfo } from "./src/data/businessInfo.js";
import { blogPosts, blogCategories } from "./src/data/blogPosts.js";
import { podcastEpisodes, podcastInfo } from "./src/data/podcastEpisodes.js";
import { galleryImages, galleryCategories } from "./src/data/gallery.js";
import { testimonials } from "./src/data/testimonials.js";
import { generalFaqs } from "./src/data/faqs.js";

const OUT = path.resolve("../shared/data");
fs.mkdirSync(OUT, { recursive: true });

function write(name, data) {
  fs.writeFileSync(path.join(OUT, name), JSON.stringify(data, null, 2) + "\n");
  console.log("wrote", name);
}

write("services.json", services);
write("businessInfo.json", businessInfo);
write("blogPosts.json", { categories: blogCategories, posts: blogPosts });
write("podcastEpisodes.json", { info: podcastInfo, episodes: podcastEpisodes });
write("gallery.json", { categories: galleryCategories, images: galleryImages });
write("testimonials.json", testimonials);
write("faqs.json", generalFaqs);
