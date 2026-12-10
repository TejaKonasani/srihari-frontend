'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { Search, Calendar, Clock, ArrowRight, Tag, X } from 'lucide-react'
import PublicHeader from '@/components/layout/PublicHeader'
import PublicFooter from '@/components/layout/PublicFooter'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

interface Article {
  id: string
  title: string
  excerpt: string
  content: string
  category: string
  date: string
  readTime: string
  featured: boolean
}

const ARTICLES: Article[] = [
  {
    id: '1',
    title: "Understanding Homeopathy: A Beginner's Guide",
    excerpt: 'Learn the fundamental principles of homeopathy, how remedies work, and what to expect from your first consultation.',
    content:
      'Homeopathy is a holistic system of medicine founded on the principle of treating each individual as a whole rather than focusing solely on isolated symptoms. During your initial consultation, Dr. Srihari takes a detailed case history covering physical symptoms, triggers, sleep patterns, stress, and constitutional traits to select a personalized remedy.',
    category: 'Education',
    date: '2026-12-05',
    readTime: '5 min read',
    featured: true,
  },
  {
    id: '2',
    title: 'Managing Migraine Naturally',
    excerpt: 'Discover how homeopathic approaches can complement your migraine management plan, including lifestyle tips and remedies.',
    content:
      'Migraines often involve recurring throbbing headaches, light sensitivity, and nausea. Individualized homeopathic care evaluates headache location, aura, hormonal or stress triggers, and thermal preferences alongside hydration, sleep hygiene, and trigger tracking.',
    category: 'Conditions',
    date: '2026-12-01',
    readTime: '7 min read',
    featured: true,
  },
  {
    id: '3',
    title: 'Homeopathy for Skin Conditions',
    excerpt: 'Explore how individualized homeopathic treatment can support the management of common skin conditions like eczema and acne.',
    content:
      'Chronic skin concerns such as eczema, recurrent urticaria, and hormonal acne often reflect internal immune and inflammatory balance. Constitutional homeopathy aims to reduce flare frequency and soothe skin sensitivity gently without harsh topical steroids.',
    category: 'Conditions',
    date: '2026-11-24',
    readTime: '6 min read',
    featured: false,
  },
  {
    id: '4',
    title: 'Preparing for Your First Consultation',
    excerpt: 'A practical guide to getting the most out of your initial homeopathic consultation, including what to bring and how to prepare.',
    content:
      'Before joining your video consultation, keep a list of your current medications, recent lab reports, and notes on when your symptoms worsen or improve. Choose a quiet, well-lit space with a stable internet connection.',
    category: 'Guides',
    date: '2026-11-18',
    readTime: '4 min read',
    featured: false,
  },
  {
    id: '5',
    title: 'The Role of Diet in Homeopathic Treatment',
    excerpt: 'Understand how dietary choices can support your homeopathic treatment and which foods to be mindful of.',
    content:
      'Taking homeopathic pills on a clean palateâ€”typically 15 to 20 minutes away from strong coffee, mint, or mealsâ€”helps absorption. A balanced whole-food diet and adequate hydration further support recovery.',
    category: 'Wellness',
    date: '2026-11-10',
    readTime: '5 min read',
    featured: false,
  },
  {
    id: '6',
    title: 'Homeopathy and Arthritis: What You Should Know',
    excerpt: 'Learn about homeopathic approaches to managing arthritis symptoms and improving joint health naturally.',
    content:
      'Joint stiffness and morning pain can significantly affect daily mobility. Homeopathic case-taking looks at whether stiffness improves with gentle movement or warmth, tailoring supportive care alongside physiotherapy.',
    category: 'Conditions',
    date: '2026-11-02',
    readTime: '6 min read',
    featured: false,
  },
]

const CATEGORIES = ['All', 'Education', 'Conditions', 'Guides', 'Wellness']

export default function ArticlesPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [activeArticle, setActiveArticle] = useState<Article | null>(null)

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return ARTICLES.filter((article) => {
      const matchesCategory = selectedCategory === 'All' || article.category === selectedCategory
      const matchesSearch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q)
      return matchesCategory && matchesSearch
    })
  }, [searchQuery, selectedCategory])

  return (
    <div className="min-h-screen bg-ivory">
      <PublicHeader />
      <main className="pt-[76px] lg:pt-[84px] pb-12">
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
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search articles..."
                  aria-label="Search articles"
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
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === cat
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
            {filteredArticles.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-body text-muted mb-4">No articles matched your search.</p>
                <Button
                  variant="secondary"
                  onClick={() => {
                    setSearchQuery('')
                    setSelectedCategory('All')
                  }}
                >
                  Reset Filters
                </Button>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {filteredArticles.map((article) => (
                  <Card
                    key={article.id}
                    className={`flex flex-col h-full hover:shadow-lg transition-shadow cursor-pointer ${
                      article.featured ? 'sm:col-span-2 lg:col-span-1' : ''
                    }`}
                  >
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
                    <h2 className="text-h3 font-heading font-semibold text-dark-text mb-2">
                      {article.title}
                    </h2>
                    <p className="text-small text-muted mb-4 flex-1 line-clamp-3">
                      {article.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-xs text-muted pt-4 border-t border-dark-text/10">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {new Date(article.date).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {article.readTime}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveArticle(article)}
                      className="mt-4 inline-flex items-center text-sm font-medium text-primary hover:underline text-left"
                    >
                      Read Article
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </button>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Article Modal */}
        {activeArticle && (
          <div
            className="fixed inset-0 z-50 bg-dark-text/50 flex items-center justify-center p-4"
            onClick={() => setActiveArticle(null)}
          >
            <div
              className="bg-white rounded-card max-w-2xl w-full p-6 sm:p-8 shadow-xl max-h-[85vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <span className="px-3 py-1 bg-sage text-primary text-xs font-medium rounded-full">
                  {activeArticle.category}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="p-1.5 rounded-lg text-muted hover:text-dark-text hover:bg-sage/40"
                  aria-label="Close article"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <h2 className="text-h2 text-dark-text mb-2">{activeArticle.title}</h2>
              <p className="text-xs text-muted mb-6">
                {new Date(activeArticle.date).toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                })}{' '}
                â€¢ {activeArticle.readTime}
              </p>
              <p className="text-body text-dark-text leading-relaxed mb-6">{activeArticle.content}</p>
              <div className="flex justify-end gap-3 pt-4 border-t border-dark-text/10">
                <Button variant="secondary" onClick={() => setActiveArticle(null)}>
                  Close
                </Button>
                <Link href="/book" className="btn btn-primary">
                  Book Consultation
                </Link>
              </div>
            </div>
          </div>
        )}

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
