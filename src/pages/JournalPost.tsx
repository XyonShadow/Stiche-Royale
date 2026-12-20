import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { getPost, journalPosts, formatPostDate, type JournalPost as Post } from "../data/journal";
import { usePageTitle } from "../hooks/usePageTitle";
import NotFound from "./NotFound";

function Article({ post }: { post: Post }) {
  usePageTitle(post.title);
  const more = journalPosts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <article className="pt-36">
      <div className="mx-auto max-w-3xl px-6">
        <Link to="/journal" className="inline-flex items-center gap-2 text-[12px] uppercase tracking-widest2 text-ink/55 hover:text-royal">
          <ArrowLeft size={14} /> Journal
        </Link>
        <p className="mt-8 text-[11px] uppercase tracking-widest2 text-royal">
          {post.category} · {formatPostDate(post.date)} · {post.readMinutes} min read
        </p>
        <h1 className="mt-4 text-4xl leading-tight text-ink sm:text-5xl">{post.title}</h1>
      </div>

      <div className="mx-auto mt-10 max-w-5xl px-6">
        <img src={post.image} alt={post.imageAlt} className="aspect-16/9 w-full object-cover" />
      </div>

      <div className="mx-auto max-w-2xl px-6 py-14">
        {post.body.map((p, i) => (
          <p key={i} className="mb-6 text-[17px] leading-[1.8] text-ink/80 first:first-letter:float-left first:first-letter:mr-3 first:first-letter:font-display first:first-letter:text-6xl first:first-letter:leading-[0.9] first:first-letter:text-royal">
            {p}
          </p>
        ))}
      </div>

      {more.length > 0 && (
        <aside className="border-t border-ink/10 bg-lilac/40 py-16">
          <div className="mx-auto max-w-5xl px-6">
            <h2 className="text-2xl text-ink">Keep reading</h2>
            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              {more.map((m) => (
                <Link key={m.slug} to={`/journal/${m.slug}`} className="group">
                  <p className="text-[11px] uppercase tracking-widest2 text-royal">{m.category}</p>
                  <h3 className="mt-2 text-xl leading-snug text-ink group-hover:text-royal">{m.title}</h3>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      )}
    </article>
  );
}

export default function JournalPost() {
  const { slug = "" } = useParams();
  const post = getPost(slug);
  if (!post) return <NotFound />;
  return <Article post={post} />;
}
