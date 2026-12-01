import { useState } from "react";
import { Link } from "react-router-dom";
import { LuChevronRight } from "react-icons/lu";

const tabs = ["All", "Engineering", "Design", "Cloud", "Data & AI", "Culture"];

const posts = [
  {
    slug: "react",
    image: "/images/bloghero.avif",
    tab: "Engineering",
    label: "Engineering",
    title: "Mastering Enterprise React Architecture",
    text: "Explore advanced React patterns including Server Components, hybrid hydration, and enterprise grade state isolation.",
    read: "8 Min Read",
    date: "May 10, 2024",
    author: "Sarah Chen",
    colors: ["#0e3a4a", "#05051a"],
  },
  {
    slug: "ux-design",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80",
    tab: "Design",
    label: "Product Design",
    title: "The Future of Enterprise UI/UX Design",
    text: "How research, hierarchy and design systems shape enterprise products people enjoy using.",
    read: "6 Min Read",
    date: "May 8, 2024",
    author: "Amelia Brooks",
    colors: ["#5b21b6", "#1e1b4b"],
  },
  {
    slug: "backend",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
    tab: "Cloud",
    label: "Cloud & Infrastructure",
    title: "Architecting Scalable Backend Infrastructure",
    text: "Caching, queues and database choices that keep your backend fast when traffic grows overnight.",
    read: "12 Min Read",
    date: "May 5, 2024",
    author: "Daniel Reyes",
    colors: ["#065f46", "#05051a"],
  },
  {
    slug: "culture",
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=800&q=80",
    tab: "Culture",
    label: "Engineering Culture",
    title: "Engineering Leadership & High Velocity Teams",
    text: "How top technology leaders build sustainable software culture, streamline technical debt, and ship with confidence.",
    read: "10 Min Read",
    date: "May 2, 2024",
    author: "Emily Park",
    colors: ["#9a3412", "#1c1917"],
  },
  {
    slug: "data",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    tab: "Data & AI",
    label: "Data & AI",
    title: "Enterprise Data Pipelines & Predictive Analytics",
    text: "From ETL pipelines to predictive AI models: building solid data engineering foundations for the long term.",
    read: "15 Min Read",
    date: "Apr 28, 2024",
    author: "Dr. Alex Kumar",
    colors: ["#1d4ed8", "#05051a"],
  },
  {
    slug: "design-systems",
    image: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=800&q=80",
    tab: "Design",
    label: "Product Engineering",
    title: "Building Multi Platform Enterprise Design Systems",
    text: "How codifying reusable design tokens and UI components accelerates release velocity and consistency.",
    read: "7 Min Read",
    date: "Apr 25, 2024",
    author: "Lisa Chang",
    colors: ["#be185d", "#312e81"],
  },
];

const Cover = ({ post }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        style={{ background: `linear-gradient(135deg, ${post.colors[0]}, ${post.colors[1]})` }}
        className="h-full w-full"
      />
    );
  }

  return (
    <img
      src={post.image}
      alt={post.title}
      onError={() => setFailed(true)}
      className="h-full w-full object-cover"
    />
  );
};

const Featured = ({ post }) => (
  <Link
    to="/blogs"
    className="group relative block h-[560px] w-full animate-[pop_0.5s_ease-out_both] overflow-hidden rounded-[28px] sm:h-[620px] sm:rounded-[40px] lg:h-[721px] lg:min-w-0 lg:flex-1 bg-[#05051a] shadow-[0_20px_60px_rgba(10,10,35,0.15)]"
  >
    <div className="absolute inset-0 transition-transform duration-[1200ms] ease-out group-hover:scale-110">
      <Cover post={post} />
    </div>
    <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-[#05051a]/65 to-[#05051a]" />

    <div className="absolute bottom-6 left-6 right-6 sm:bottom-[54px] sm:left-[54px] sm:right-[54px]">
      <div className="flex flex-wrap items-center gap-[14px]">
        <span className="flex h-[31px] items-center rounded-full bg-amber-500 px-[13px] text-[13px] font-bold uppercase tracking-[0.1em] text-[#05051a]">
          {post.label}
        </span>
        <span className="text-[14px] font-bold uppercase tracking-[0.12em] text-white/90">
          {post.read}
        </span>
      </div>

      <h2 className="mt-4 text-[28px] font-bold leading-[34px] tracking-tight text-white sm:mt-[24px] sm:text-[40px] sm:leading-[48px] lg:text-[46px] lg:leading-[54px] min-[90rem]:text-[58px] min-[90rem]:leading-[67px] transition-colors duration-300 group-hover:text-amber-500">
        {post.title}
      </h2>

      <p className="mt-3 max-w-[660px] text-[15px] leading-[24px] text-gray-300 sm:mt-[20px] sm:text-[17px] sm:leading-[27px] min-[90rem]:text-[20px] min-[90rem]:leading-[31px]">
        {post.text}
      </p>

      <div className="mt-5 flex items-center gap-[14px] sm:mt-[26px]">
        <span className="flex h-[45px] w-[45px] items-center justify-center rounded-full border border-white/20 bg-white/10 text-[16px] font-bold text-white">
          {post.author[0]}
        </span>
        <div>
          <p className="text-[17px] font-bold leading-tight text-white">{post.author}</p>
          <p className="text-[15px] text-gray-400">{post.date}</p>
        </div>
      </div>
    </div>
  </Link>
);

const SideCard = ({ post, order }) => (
  <Link
    to="/blogs"
    style={{ animationDelay: `${(order + 1) * 120}ms` }}
    className="group block animate-[pop_0.5s_ease-out_both] overflow-hidden rounded-[28px] border border-gray-100 bg-white shadow-[0_10px_40px_rgba(10,10,35,0.07)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_28px_60px_rgba(10,10,35,0.14)]"
  >
    <div className="relative h-[197px] overflow-hidden">
      <div className="h-full w-full transition-transform duration-[900ms] ease-out group-hover:scale-110">
        <Cover post={post} />
      </div>
      <span className="absolute left-[18px] top-[18px] flex h-[31px] items-center rounded-full bg-[#05051a]/90 px-[16px] text-[11px] font-bold uppercase tracking-[0.12em] text-white backdrop-blur-sm">
        {post.label}
      </span>
    </div>

    <div className="px-[28px] pb-[24px] pt-[26px]">
      <h3 className="text-[24px] font-bold leading-[28px] tracking-tight text-[#05051a] transition-colors duration-300 group-hover:text-amber-500">
        {post.title}
      </h3>
      <div className="mt-[22px] flex items-center justify-between border-t border-gray-100 pt-[20px] text-[12px] font-bold uppercase tracking-[0.1em] text-gray-400">
        <span>{post.date}</span>
        <span>{post.read}</span>
      </div>
    </div>
  </Link>
);

const GridCard = ({ post, order }) => (
  <Link
    to="/blogs"
    style={{ animationDelay: `${order * 90}ms` }}
    className="group block animate-[pop_0.5s_ease-out_both] overflow-hidden rounded-[28px] border border-gray-100 bg-white shadow-[0_10px_40px_rgba(10,10,35,0.07)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_28px_60px_rgba(10,10,35,0.14)]"
  >
    <div className="relative h-[240px] overflow-hidden sm:h-[285px]">
      <div className="h-full w-full transition-transform duration-[900ms] ease-out group-hover:scale-110">
        <Cover post={post} />
      </div>
      <span className="absolute left-[18px] top-[18px] flex h-[31px] items-center rounded-full bg-white px-[16px] text-[11px] font-bold uppercase tracking-[0.12em] text-[#05051a]">
        {post.label}
      </span>
    </div>

    <div className="px-6 pb-6 pt-6 sm:px-[36px] sm:pb-[34px] sm:pt-[34px]">
      <div className="flex items-center gap-[10px] text-[12px] font-bold uppercase tracking-[0.1em] text-gray-400">
        {post.date}
        <span className="h-[5px] w-[5px] rounded-full bg-amber-500" />
        {post.read}
      </div>

      <h3 className="mt-[20px] text-[24px] font-bold leading-[32px] tracking-tight text-[#05051a] sm:text-[28px] sm:leading-[37px] transition-colors duration-300 group-hover:text-amber-500">
        {post.title}
      </h3>

      <p className="mt-[16px] line-clamp-2 text-[17px] leading-[25px] text-slate-500">
        {post.text}
      </p>

      <div className="mt-[28px] flex items-center justify-between border-t border-gray-100 pt-[24px]">
        <div className="flex items-center gap-[14px]">
          <span className="flex h-[36px] w-[36px] items-center justify-center rounded-full bg-amber-500 text-[14px] font-bold text-white">
            {post.author[0]}
          </span>
          <span className="text-[16px] font-bold text-[#05051a]">{post.author}</span>
        </div>
        <span className="flex h-[36px] w-[36px] items-center justify-center rounded-full border border-gray-200 text-gray-500 transition-all duration-300 group-hover:border-amber-500 group-hover:bg-amber-500 group-hover:text-white">
          <LuChevronRight size={18} />
        </span>
      </div>
    </div>
  </Link>
);

const BlogPosts = ({ query, onClear }) => {
  const [tab, setTab] = useState("All");

  const q = query.trim().toLowerCase();
  const filtering = tab !== "All" || q !== "";

  const shown = posts.filter(
    (p) =>
      (tab === "All" || p.tab === tab) &&
      (p.title + p.text + p.label).toLowerCase().includes(q)
  );

  return (
    <section id="articles" className="w-full scroll-mt-[90px] bg-[#fafbfd] pb-[30px] pt-[72px] lg:pt-[110px]">
      <div className="mx-auto w-full max-w-[1334px] px-5 sm:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="-mx-5 flex items-center gap-3 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden">
            {tabs.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`h-[42px] shrink-0 whitespace-nowrap rounded-xl border px-[20px] text-[13px] font-bold uppercase tracking-[0.1em] transition-all duration-300 ${
                  tab === t
                    ? "border-[#05051a] bg-[#05051a] text-white shadow-lg"
                    : "border-gray-200 bg-white text-slate-600 hover:border-[#05051a] hover:text-[#05051a]"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            {q && (
              <button
                onClick={onClear}
                className="text-[12px] font-bold uppercase tracking-[0.1em] text-amber-600 hover:underline"
              >
                Clear search
              </button>
            )}
            <span className="text-[12px] font-bold uppercase tracking-[0.1em] text-gray-400">
              Showing {shown.length} Articles
            </span>
          </div>
        </div>

        <div className="mt-8 h-px w-full bg-gray-200" />

        {shown.length === 0 && (
          <p className="py-20 text-center text-[18px] text-slate-500">
            No articles found. Try a different search or category.
          </p>
        )}

        {!filtering && (
          <>
            <div className="mt-8 flex flex-col gap-6 lg:mt-[44px] lg:flex-row lg:gap-[28px]">
              <Featured post={posts[0]} />
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:flex lg:w-[404px] lg:shrink-0 lg:flex-col lg:gap-[28px]">
                <SideCard post={posts[1]} order={0} />
                <SideCard post={posts[2]} order={1} />
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-[56px] lg:grid-cols-3 lg:gap-[36px]">
              {posts.slice(3).map((p, i) => (
                <GridCard key={p.slug} post={p} order={i} />
              ))}
            </div>
          </>
        )}

        {filtering && shown.length > 0 && (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-[44px] lg:grid-cols-3 lg:gap-[36px]">
            {shown.map((p, i) => (
              <GridCard key={`${tab}-${p.slug}`} post={p} order={i % 3} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default BlogPosts;