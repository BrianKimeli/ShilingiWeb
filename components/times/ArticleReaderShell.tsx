"use client";

import React, { useState } from "react";
import RichArticleRenderer from "@/components/times/RichArticleRenderer";
import AdPlacement from "@/components/times/AdPlacement";
import ArticleClientActions from "@/app/(frontend)/times/[slug]/ArticleClientActions";
import type {
  PlatformSupportSettings,
  PublicComment,
  SponsorItem,
} from "@/lib/types";

type Props = {
  articleSlug: string;
  content: string;
  initialLikes: number;
  initialComments: PublicComment[];
  inArticleSponsor?: SponsorItem | null;
  siteSettings: PlatformSupportSettings;
};

export default function ArticleReaderShell({
  articleSlug,
  content,
  initialLikes,
  initialComments,
  inArticleSponsor = null,
  siteSettings,
}: Props) {
  const [fontSize, setFontSize] = useState<"normal" | "large">("normal");

  return (
    <>
      <RichArticleRenderer content={content} fontSize={fontSize} />
      <AdPlacement type="in-article" sponsor={inArticleSponsor} />
      <ArticleClientActions
        articleSlug={articleSlug}
        initialLikes={initialLikes}
        initialComments={initialComments}
        siteSettings={siteSettings}
        fontSize={fontSize}
        onFontSizeChange={setFontSize}
      />
    </>
  );
}
