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
import { Enquiries } from "./collections/Enquiries";
import { EnquiryExports } from "./collections/EnquiryExports";
import { SiteSettings } from "./globals/SiteSettings";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

const payloadSecret = process.env.PAYLOAD_SECRET;
if (!payloadSecret && process.env.NODE_ENV === "production") {
  throw new Error(
    "PAYLOAD_SECRET environment variable is required in production."
  );
}

const s3Endpoint = process.env.R2_ENDPOINT || process.env.AWS_ENDPOINT_URL_S3;
const s3Bucket =
  process.env.R2_BUCKET ||
  process.env.S3_BUCKET ||
  (process.env.AWS_ENDPOINT_URL_S3 ? "uploads" : undefined);
const s3AccessKeyId =
  process.env.R2_ACCESS_KEY_ID || process.env.AWS_ACCESS_KEY_ID || "";
const s3SecretAccessKey =
  process.env.R2_SECRET_ACCESS_KEY || process.env.AWS_SECRET_ACCESS_KEY || "";
const s3Region = process.env.R2_ENDPOINT
  ? "auto"
  : process.env.AWS_REGION || "auto";
const s3PublicUrl = (process.env.R2_PUBLIC_URL || process.env.S3_PUBLIC_URL)?.replace(
  /\/$/,
  ""
);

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
  collections: [
    Articles,
    Writers,
    Media,
    Comments,
    Subscribers,
    Enquiries,
    EnquiryExports,
    Sponsors,
    Users,
  ],
  globals: [SiteSettings],
  editor: lexicalEditor(),
  secret: payloadSecret || "dev-secret-change-in-production",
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
    ...(s3Bucket && s3Endpoint && s3AccessKeyId && s3SecretAccessKey
      ? [
          s3Storage({
            collections: {
              media: {
                ...(s3PublicUrl
                  ? {
                      generateFileURL: ({ filename: fileName, prefix }) =>
                        prefix
                          ? `${s3PublicUrl}/${prefix}/${fileName}`
                          : `${s3PublicUrl}/${fileName}`,
                    }
                  : {}),
              },
            },
            bucket: s3Bucket,
            config: {
              forcePathStyle: true,
              region: s3Region,
              credentials: {
                accessKeyId: s3AccessKeyId,
                secretAccessKey: s3SecretAccessKey,
              },
              endpoint: s3Endpoint,
            },
          }),
        ]
      : []),
  ],
});
