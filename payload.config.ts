import path from "path";
import { fileURLToPath } from "url";
import { buildConfig } from "payload";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { s3Storage } from "@payloadcms/storage-s3";
import sharp from "sharp";

import { Users } from "./collections/Users";
import { Media } from "./collections/Media";
import { Writers } from "./collections/Writers";
import { Articles } from "./collections/Articles";
import { Subscribers } from "./collections/Subscribers";
import { Comments } from "./collections/Comments";
import { Sponsors } from "./collections/Sponsors";
import { SiteSettings } from "./globals/SiteSettings";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

const r2Bucket = process.env.R2_BUCKET;
const r2Endpoint = process.env.R2_ENDPOINT;
const r2PublicUrl = process.env.R2_PUBLIC_URL?.replace(/\/$/, "");

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    components: {
      beforeDashboard: ["./components/payload/AIDraftWidget"],
    },
    meta: {
      titleSuffix: " | Shilingi Times CMS",
    },
  },
  collections: [Articles, Writers, Media, Comments, Subscribers, Sponsors, Users],
  globals: [SiteSettings],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || "dev-secret-change-in-production",
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || "",
    },
  }),
  sharp,
  plugins: [
    ...(r2Bucket && r2Endpoint
      ? [
          s3Storage({
            collections: {
              media: {
                ...(r2PublicUrl
                  ? {
                      generateFileURL: ({ filename: fileName, prefix }) =>
                        prefix ? `${r2PublicUrl}/${prefix}/${fileName}` : `${r2PublicUrl}/${fileName}`,
                    }
                  : {}),
              },
            },
            bucket: r2Bucket,
            config: {
              forcePathStyle: true,
              region: "auto",
              credentials: {
                accessKeyId: process.env.R2_ACCESS_KEY_ID || "",
                secretAccessKey: process.env.R2_SECRET_ACCESS_KEY || "",
              },
              endpoint: r2Endpoint,
            },
          }),
        ]
      : []),
  ],
});
