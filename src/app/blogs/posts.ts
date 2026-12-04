import type { BlogMeta } from "./types";
import { blog as fluidPost } from "./fluid-simulation/blog";
import { blog as visualCryptographyPost } from "./visual-cryptography/blog";

export const posts: BlogMeta[] = [visualCryptographyPost, fluidPost]
