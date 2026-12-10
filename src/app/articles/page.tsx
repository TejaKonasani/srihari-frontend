import Link from 'next/link'
import { Search, Calendar, Clock, ArrowRight, Tag } from 'lucide-react'
import PublicHeader from '@/components/layout/PublicHeader'
import PublicFooter from '@/components/layout/PublicFooter'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

const ARTICLES = [
  {
    id: '1',
    title: 'Understanding Homeopathy: A Beginner\'s Guide',
    excerpt: 'Learn the fundamental principles of homeopathy, how remedies work, and what to expect from your first consultation.',
    category: 'Education',
    date: '2027-01-15',
    readTime: '5 min read',
    featured: true,
  },
  {
    id: '2',
    title: 'Managing Migraine Naturally',
    excerpt: 'Discover how homeopathic approaches can complement your migraine management plan, including lifestyle tips and remedies.',
    category: 'Conditions',
    date: '2027-01-10',
    readTime: '7 min read',
    featured: true,
  },
  {
    id: '3',
    title: 'Homeopathy for Skin Conditions',
    excerpt: 'Explore how individualized homeopathic treatment can support the management of common skin conditions like eczema and acne.',
    category: 'Conditions',
    date: '2027-01-05',
    readTime: '6 min read',
    featured: false,
  },
  {
    id: '4',
    title: 'Preparing for Your First Consultation',
    excerpt: 'A practical guide to getting the most out of your initial homeopathic consultation, including what to bring and how to prepare.',
    category: 'Guides',
    date: '2026-12-28',
    readTime: '4 min read',
    featured: false,
  },
  {
    id: '5',
    title: 'The Role of Diet in Homeopathic Treatment',
    excerpt: 'Understand how dietary choices can support your homeopathic treatment and which foods to be mindful of.',
    category: 'Wellness',
    date: '2026-12-20',
    readTime: '5 min read',
    featured: false,
  },
  {
    id: '6',
    title: 'Homeopathy and Arthritis: What You Should Know',
    excerpt: 'Learn about homeopathic approaches to managing arthritis symptoms and improving joint health naturally.',
    category: 'Conditions',
    date: '2026-12-15',
    readTime: '6 min read',
    featured: false,
  },
]

const CATEGORIES = ['All', 'Education', 'Conditions', 'Guides', 'Wellness']

export default function ArticlesPage() {
  return (
    <div className="min-h-screen bg-ivory">
      <PublicHeader />
      <main className="pt-16 lg:pt-20 pb-12">
        {/* Hero */}
        <section className="bg-gradient-to-br from-sage/30 to-ivory py-12 sm:py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-h1 text-dark-text mb-4 text-center">Health Articles</h1>
            <p className="text-body text-muted text-center max-w-2xl mx-auto mb-8">
              Educate yourself with clinician-reviewed articles on homeopathy, health conditions, 
              and wellness tips.
            </p>
            {/* Search */}
            <div className="max-w-xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                <input
                  type="text"
                  placeholder="Search articles..."
                  className="input pl-12"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Category Filters */}
        <section className="py-6 border-b border-sage">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap gap-2 justify-center">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    cat === 'All'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-white text-dark-text hover:bg-sage/50 border border-dark-text/10'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Articles Grid */}
        <section className="py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {ARTICLES.map((article) => (
                <Card key={article.id} className={`flex flex-col h-full ${article.featured ? 'sm:col-span-2 lg:col-span-1' : ''}`}>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-2.5 py-1 bg-sage/50 text-primary text-xs rounded-full flex items-center gap-1">
                      <Tag className="w-3 h-3" />
                      {article.category}
                    </span>
                    {article.featured && (
                      <span className="px-2.5 py-1 bg-amber-100 text-amber-800 text-xs rounded-full">
                        Featured
                      </span>
                    )}
                  </div>
                  <h2 className="text-h3 font-heading font-semibold text-dark-text mb-2 flex-1">
                    {article.title}
                  </h2>
                  <p className="text-small text-muted mb-4 line-clamp-3">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-xs text-muted pt-4 border-t border-dark-text/10">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {new Date(article.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {article.readTime}
                    </span>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Disclaimer */}
        <section className="py-8 bg-amber-50 border-t border-amber-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-sm text-amber-800">
              <strong>Disclaimer:</strong> These articles are for educational purposes only and do not 
              constitute medical advice, diagnosis, or treatment. Always consult a qualified healthcare 
              provider for medical concerns.
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="py-12 sm:py-16 bg-primary">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-h2 text-primary-foreground mb-4">Need Personalized Care?</h2>
            <p className="text-body text-primary-foreground/80 mb-8">
              Book a consultation for a personalized treatment plan tailored to your needs.
            </p>
            <Link href="/book" className="btn bg-primary-foreground text-primary hover:bg-white text-base">
              Book Consultation
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  )
}
