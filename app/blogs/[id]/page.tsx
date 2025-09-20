"use client";

import Navbar from "@/components/Navbar";
import Link from "next/link";
import Image from "next/image";
import Footer from "@/components/Footer";
import blogsData from "@/data/blogs.json";
import { notFound } from "next/navigation";
import { use } from "react";

interface BlogContent {
  type: string;
  level?: number;
  text?: string;
  src?: string;
  alt?: string;
  caption?: string;
}

interface Blog {
  id: number;
  title: string;
  image: string;
  excerpt: string;
  content: BlogContent[];
}

export default function BlogPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const blogId = parseInt(resolvedParams.id);
  const blog: Blog | undefined = blogsData.blogs.find(b => b.id === blogId);
  
  if (!blog) {
    notFound();
  }

  const currentIndex = blogsData.blogs.findIndex(b => b.id === blogId);
  const prevBlog = currentIndex > 0 ? blogsData.blogs[currentIndex - 1] : null;
  const nextBlog = currentIndex < blogsData.blogs.length - 1 ? blogsData.blogs[currentIndex + 1] : null;

  const renderContent = (content: BlogContent[]) => {
    return content.map((item, index) => {
      switch (item.type) {
        case 'heading':
          const headingClasses = {
            1: "text-4xl md:text-5xl font-bold text-zinc-700 mb-8 mt-12 urw-bold",
            2: "text-3xl md:text-4xl font-bold text-zinc-700 mb-6 mt-10 urw-bold",
            3: "text-2xl md:text-3xl font-bold text-zinc-700 mb-4 mt-8 urw-bold"
          };
          const HeadingComponent = item.level === 1 ? 'h1' : item.level === 2 ? 'h2' : 'h3';
          return (
            <HeadingComponent key={index} className={headingClasses[item.level as keyof typeof headingClasses]}>
              {item.text}
            </HeadingComponent>
          );
        
        case 'paragraph':
          return (
            <p key={index} className="text-zinc-700 text-lg leading-relaxed mb-6 sentient-light">
              {item.text}
            </p>
          );
        
        case 'image':
          return (
            <div key={index} className="my-8">
              <div className="relative h-64 md:h-96 overflow-hidden rounded-lg">
                <Image
                  src={item.src || ''}
                  alt={item.alt || ''}
                  fill
                  className="object-cover"
                />
              </div>
              {item.caption && (
                <p className="text-sm text-gray-600 mt-3 text-center italic">
                  {item.caption}
                </p>
              )}
            </div>
          );
        
        default:
          return null;
      }
    });
  };

  return (
    <>
      <Navbar />
      
      {/* Blog Header */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-8">
            <Link href="/" className="hover:text-gray-900 transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/blogs" className="hover:text-gray-900 transition-colors">
              Blogs
            </Link>
            <span>/</span>
            <span className="text-gray-900">{blog.title}</span>
          </nav>

          {/* Blog Title */}
          <h1 className="text-4xl md:text-6xl font-bold text-zinc-700 mb-8 urw-bold leading-tight">
            {blog.title}
          </h1>

          {/* Featured Image */}
          <div className="relative h-64 md:h-[500px] overflow-hidden">
            <Image
              src={blog.image}
              alt={blog.title}
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Blog Content */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-lg max-w-none">
            {renderContent(blog.content)}
          </div>
        </div>
      </section>

      {/* Previous/Next Navigation */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Previous Blog */}
            {prevBlog ? (
              <Link href={`/blogs/${prevBlog.id}`} className="group">
                <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={prevBlog.image}
                      alt={prevBlog.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <div className="text-sm text-gray-500 mb-2 urw-bold uppercase tracking-wide">
                      Previous Blog
                    </div>
                    <h3 className="text-xl font-bold text-zinc-700 mb-2 urw-bold group-hover:text-yellow-600 transition-colors">
                      {prevBlog.title}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-2">
                      {prevBlog.excerpt}
                    </p>
                  </div>
                </div>
              </Link>
            ) : (
              <div></div>
            )}

            {/* Next Blog */}
            {nextBlog ? (
              <Link href={`/blogs/${nextBlog.id}`} className="group">
                <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={nextBlog.image}
                      alt={nextBlog.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <div className="text-sm text-gray-500 mb-2 urw-bold uppercase tracking-wide">
                      Next Blog
                    </div>
                    <h3 className="text-xl font-bold text-zinc-700 mb-2 urw-bold group-hover:text-yellow-600 transition-colors">
                      {nextBlog.title}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-2">
                      {nextBlog.excerpt}
                    </p>
                  </div>
                </div>
              </Link>
            ) : (
              <div></div>
            )}
          </div>

          {/* Back to Blogs */}
          <div className="text-center mt-12">
            <Link
              href="/blogs"
              className="inline-block bg-yellow-400 text-black px-8 py-3 rounded-full font-semibold hover:bg-yellow-500 transition-colors urw-bold text-sm tracking-wide uppercase"
            >
              Back to All Blogs
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
