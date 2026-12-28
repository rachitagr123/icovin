import { cpSync } from "node:fs";
cpSync("assets/images", "public/images", { recursive: true });
