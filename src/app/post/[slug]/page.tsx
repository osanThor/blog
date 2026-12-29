import {
  getAllPosts,
  getPost,
  getSeries,
} from "@/services/posts.service.velite";
import { getMetadata } from "@/utils/getMetadata";
import { MDXContent } from "@/components/post/mdx/MDXContent";
import { notFound } from "next/navigation";
import { META } from "@/constants/meta";
import dynamic from "next/dynamic";
const Giscus = dynamic(() => import("@/components/post/Giscus"));
const PostContentsContainer = dynamic(
  () => import("@/containers/post/PostContentsContainer")
);
const PostSeriesContainer = dynamic(
  () => import("@/containers/post/PostSeriesContainer")
);
const PostSideTOCContainer = dynamic(
  () => import("@/containers/post/PostSideTOCContainer")
);

export function generateStaticParams() {
  return getAllPosts().map((post) => {
    return {
      slug: post.href,
    };
  });
}

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const data = getPost(slug);

  if (!data) notFound();

  const { title, description, href } = data;

  const url = META.url;

  const ogUrl = new URL(`${url}/api/og`);
  ogUrl.searchParams.set("title", title);
  return getMetadata({
    title,
    description,
    ogImage: ogUrl.toString(),
    asPath: `${url}/post/${href}`,
  });
}

export default async function PostDetailPage({ params }: Props) {
  const { slug } = await params;
  const data = getPost(slug);

  if (!data) notFound();

  const serieses = getSeries(data.series).map(
    ({ href, title, tags, date, cover, img, blurDataURL }) => ({
      href,
      title,
      tags,
      date,
      cover,
      img,
      blurDataURL,
    })
  );

  return (
    <>
      <div className="w-full flex gap-[5%]">
        <article className="w-full md:w-[70%] max-w-full flex-1 mb-7 ">
          <PostContentsContainer data={data} />
          <div id="viewer" className="text-pretty">
            <MDXContent code={data.content} />
          </div>
        </article>
        <PostSideTOCContainer />
      </div>
      <Giscus />
      {!!serieses.length && (
        <PostSeriesContainer
          key={data.href}
          series={data.series!}
          currentHref={data.href}
          list={serieses}
        />
      )}
    </>
  );
}
